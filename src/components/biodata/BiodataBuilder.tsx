import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  emptyBiodata,
  loadDraft,
  loadTemplate,
  saveDraft,
  saveTemplate,
  type Biodata,
} from "@/lib/biodata";
import { TEMPLATES, getTemplate } from "@/components/biodata/templates";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { downloadPDF, downloadPNG, shareWhatsApp } from "@/lib/export";
import { ArrowLeft, ArrowRight, Download, FileImage, Loader2, Share2, Upload } from "lucide-react";
import { toast } from "sonner";

const STEPS = ["Personal", "Community", "Education", "Family", "Preference & About", "Review"] as const;

export function BiodataBuilder() {
  const [data, setData] = useState<Biodata>(() => loadDraft() ?? emptyBiodata);
  const [templateId, setTemplateId] = useState<string>(() => loadTemplate() ?? "classic");
  const [step, setStep] = useState(0);
  const [exporting, setExporting] = useState<"pdf" | "png" | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    saveDraft(data);
  }, [data]);
  useEffect(() => {
    saveTemplate(templateId);
  }, [templateId]);

  const set = <K extends keyof Biodata>(k: K, v: Biodata[K]) =>
    setData((d) => ({ ...d, [k]: v }));

  const onPhoto = (file?: File) => {
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      toast.error("Please use an image under 4 MB");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => set("photo", reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleExport = async (kind: "pdf" | "png") => {
    if (!previewRef.current) return;
    if (!data.fullName) {
      toast.error("Please add your name first");
      return;
    }
    setExporting(kind);
    try {
      const filename = `${data.fullName.replace(/\s+/g, "_")}_biodata`;
      if (kind === "pdf") await downloadPDF(previewRef.current, `${filename}.pdf`);
      else await downloadPNG(previewRef.current, `${filename}.png`);
      toast.success(`Downloaded ${kind.toUpperCase()}`);
    } catch (e) {
      console.error(e);
      const message = e instanceof Error ? e.message : "Unknown error";
      toast.error(`Could not generate file. ${message}`);
    } finally {
      setExporting(null);
    }
  };

  const Tpl = useMemo(() => getTemplate(templateId).Component, [templateId]);

  return (
    <div className="min-h-screen bg-cream">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-2">
            <span className="font-display text-xl font-semibold text-primary">Vivaha</span>
            <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Biodata</span>
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => shareWhatsApp(data.fullName)}>
              <Share2 className="mr-1 h-4 w-4" /> Share
            </Button>
            <Button
              size="sm"
              onClick={() => handleExport("pdf")}
              disabled={!!exporting}
              className="bg-primary"
            >
              {exporting === "pdf" ? <Loader2 className="mr-1 h-4 w-4 animate-spin" /> : <Download className="mr-1 h-4 w-4" />}
              PDF
            </Button>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => handleExport("png")}
              disabled={!!exporting}
            >
              {exporting === "png" ? <Loader2 className="mr-1 h-4 w-4 animate-spin" /> : <FileImage className="mr-1 h-4 w-4" />}
              PNG
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1400px] gap-6 px-4 py-6 lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)]">
        {/* LEFT: form */}
        <div className="space-y-4">
          <div className="rounded-2xl border bg-card p-5 shadow-[var(--shadow-soft)]">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold">Choose template</h2>
              <Link to="/templates" className="text-xs text-primary underline-offset-2 hover:underline">
                See all
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {TEMPLATES.map((t) => {
                const TplPreview = t.Component;
                const active = templateId === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setTemplateId(t.id)}
                    className={`group overflow-hidden rounded-lg border-2 text-left transition ${
                      active
                        ? "border-primary shadow-[var(--shadow-soft)]"
                        : "border-border hover:border-primary/40"
                    }`}
                  >
                    <div
                      className="relative w-full overflow-hidden bg-secondary/40"
                      style={{ aspectRatio: "210 / 297" }}
                    >
                      {/* Scaled down A4 preview. Width is the container's width;
                          we render the template at A4 (210mm) and scale to fit. */}
                      <div
                        className="pointer-events-none absolute left-0 top-0 origin-top-left"
                        style={{
                          width: "210mm",
                          height: "297mm",
                          // 210mm ≈ 793.7px. Scale so width fits typical thumb (~150px).
                          transform: "scale(0.19)",
                        }}
                      >
                        <TplPreview data={data.fullName ? data : { ...data, fullName: "Preview" }} />
                      </div>
                      {active && (
                        <div className="absolute inset-0 ring-2 ring-inset ring-primary" />
                      )}
                    </div>
                    <div className="truncate bg-background px-1.5 py-1 text-[10.5px] font-medium leading-tight">
                      {t.name}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border bg-card p-5 shadow-[var(--shadow-soft)]">
            <Stepper step={step} onStep={setStep} />

            <div className="mt-5 space-y-4">
              {step === 0 && (
                <>
                  <PhotoUpload value={data.photo} onChange={onPhoto} onClear={() => set("photo", "")} />
                  <Field label="Full Name *">
                    <Input value={data.fullName} onChange={(e) => set("fullName", e.target.value)} placeholder="Aarav Sharma" />
                  </Field>
                  <Two>
                    <Field label="Gender">
                      <SelectField
                        value={data.gender}
                        onChange={(v) => set("gender", v as Biodata["gender"])}
                        options={["Male", "Female", "Other"]}
                      />
                    </Field>
                    <Field label="Date of Birth">
                      <Input type="date" value={data.dateOfBirth} onChange={(e) => set("dateOfBirth", e.target.value)} />
                    </Field>
                  </Two>
                  <Two>
                    <Field label="Time of Birth">
                      <Input type="time" value={data.timeOfBirth} onChange={(e) => set("timeOfBirth", e.target.value)} />
                    </Field>
                    <Field label="Place of Birth">
                      <Input value={data.placeOfBirth} onChange={(e) => set("placeOfBirth", e.target.value)} />
                    </Field>
                  </Two>
                  <Two>
                    <Field label="Height (cm)">
                      <Input type="number" value={data.heightCm} onChange={(e) => set("heightCm", e.target.value)} placeholder="172" />
                    </Field>
                    <Field label="Weight (kg)">
                      <Input type="number" value={data.weight} onChange={(e) => set("weight", e.target.value)} />
                    </Field>
                  </Two>
                  <Two>
                    <Field label="Complexion">
                      <SelectField
                        value={data.complexion}
                        onChange={(v) => set("complexion", v)}
                        options={["Very Fair", "Fair", "Wheatish", "Dusky", "Dark"]}
                      />
                    </Field>
                    <Field label="Body Type">
                      <SelectField
                        value={data.bodyType}
                        onChange={(v) => set("bodyType", v)}
                        options={["Slim", "Average", "Athletic", "Heavy"]}
                      />
                    </Field>
                  </Two>
                  <Two>
                    <Field label="Blood Group">
                      <SelectField
                        value={data.bloodGroup}
                        onChange={(v) => set("bloodGroup", v)}
                        options={["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]}
                      />
                    </Field>
                    <Field label="Marital Status">
                      <SelectField
                        value={data.maritalStatus}
                        onChange={(v) => set("maritalStatus", v)}
                        options={["Never Married", "Divorced", "Widowed", "Separated"]}
                      />
                    </Field>
                  </Two>
                </>
              )}

              {step === 1 && (
                <>
                  <Two>
                    <Field label="Religion">
                      <SelectField
                        value={data.religion}
                        onChange={(v) => set("religion", v)}
                        options={["Hindu", "Muslim", "Sikh", "Christian", "Jain", "Buddhist", "Other"]}
                      />
                    </Field>
                    <Field label="Mother Tongue">
                      <Input value={data.motherTongue} onChange={(e) => set("motherTongue", e.target.value)} />
                    </Field>
                  </Two>
                  <Two>
                    <Field label="Caste">
                      <Input value={data.caste} onChange={(e) => set("caste", e.target.value)} />
                    </Field>
                    <Field label="Sub-Caste">
                      <Input value={data.subCaste} onChange={(e) => set("subCaste", e.target.value)} />
                    </Field>
                  </Two>
                  <Field label="Gotra">
                    <Input value={data.gotra} onChange={(e) => set("gotra", e.target.value)} />
                  </Field>

                  <div className="rounded-lg border bg-secondary/40 p-3">
                    <div className="flex items-center justify-between">
                      <Label className="font-medium">Show horoscope details</Label>
                      <Switch
                        checked={!!data.showHoroscope}
                        onCheckedChange={(v) => set("showHoroscope", v)}
                      />
                    </div>
                    {data.showHoroscope && (
                      <div className="mt-3 space-y-3">
                        <Two>
                          <Field label="Rashi">
                            <Input value={data.rashi} onChange={(e) => set("rashi", e.target.value)} />
                          </Field>
                          <Field label="Nakshatra">
                            <Input value={data.nakshatra} onChange={(e) => set("nakshatra", e.target.value)} />
                          </Field>
                        </Two>
                        <Field label="Manglik">
                          <SelectField
                            value={data.manglik}
                            onChange={(v) => set("manglik", v)}
                            options={["No", "Yes", "Anshik (Partial)"]}
                          />
                        </Field>
                      </div>
                    )}
                  </div>

                  <Field label="Current Address">
                    <Textarea rows={2} value={data.currentAddress} onChange={(e) => set("currentAddress", e.target.value)} />
                  </Field>
                  <Two>
                    <Field label="City">
                      <Input value={data.city} onChange={(e) => set("city", e.target.value)} />
                    </Field>
                    <Field label="State">
                      <Input value={data.state} onChange={(e) => set("state", e.target.value)} />
                    </Field>
                  </Two>
                </>
              )}

              {step === 2 && (
                <>
                  <Field label="Highest Qualification">
                    <Input value={data.qualification} onChange={(e) => set("qualification", e.target.value)} placeholder="B.Tech, MBA…" />
                  </Field>
                  <Field label="College / University">
                    <Input value={data.college} onChange={(e) => set("college", e.target.value)} />
                  </Field>
                  <Two>
                    <Field label="Occupation">
                      <Input value={data.occupation} onChange={(e) => set("occupation", e.target.value)} />
                    </Field>
                    <Field label="Company">
                      <Input value={data.company} onChange={(e) => set("company", e.target.value)} />
                    </Field>
                  </Two>
                  <Two>
                    <Field label="Annual Income">
                      <SelectField
                        value={data.income}
                        onChange={(v) => set("income", v)}
                        options={[
                          "Below ₹3 LPA",
                          "₹3 - 6 LPA",
                          "₹6 - 10 LPA",
                          "₹10 - 15 LPA",
                          "₹15 - 25 LPA",
                          "₹25 - 50 LPA",
                          "₹50 LPA+",
                        ]}
                      />
                    </Field>
                    <Field label="Work Location">
                      <Input value={data.workLocation} onChange={(e) => set("workLocation", e.target.value)} />
                    </Field>
                  </Two>
                </>
              )}

              {step === 3 && (
                <>
                  <Two>
                    <Field label="Father's Name">
                      <Input value={data.fatherName} onChange={(e) => set("fatherName", e.target.value)} />
                    </Field>
                    <Field label="Father's Occupation">
                      <Input value={data.fatherOccupation} onChange={(e) => set("fatherOccupation", e.target.value)} />
                    </Field>
                  </Two>
                  <Two>
                    <Field label="Mother's Name">
                      <Input value={data.motherName} onChange={(e) => set("motherName", e.target.value)} />
                    </Field>
                    <Field label="Mother's Occupation">
                      <Input value={data.motherOccupation} onChange={(e) => set("motherOccupation", e.target.value)} />
                    </Field>
                  </Two>
                  <Field label="Siblings">
                    <Input value={data.siblings} onChange={(e) => set("siblings", e.target.value)} placeholder="1 elder brother (married)" />
                  </Field>
                  <Two>
                    <Field label="Family Type">
                      <SelectField
                        value={data.familyType}
                        onChange={(v) => set("familyType", v)}
                        options={["Nuclear", "Joint"]}
                      />
                    </Field>
                    <Field label="Family Status">
                      <SelectField
                        value={data.familyStatus}
                        onChange={(v) => set("familyStatus", v)}
                        options={["Middle Class", "Upper Middle Class", "Affluent", "Elite"]}
                      />
                    </Field>
                  </Two>
                </>
              )}

              {step === 4 && (
                <>
                  <Two>
                    <Field label="Preferred Age Range">
                      <Input value={data.partnerAgeRange} onChange={(e) => set("partnerAgeRange", e.target.value)} placeholder="25 - 30 years" />
                    </Field>
                    <Field label="Preferred Height">
                      <Input value={data.partnerHeight} onChange={(e) => set("partnerHeight", e.target.value)} />
                    </Field>
                  </Two>
                  <Two>
                    <Field label="Preferred Religion">
                      <Input value={data.partnerReligion} onChange={(e) => set("partnerReligion", e.target.value)} />
                    </Field>
                    <Field label="Preferred Education">
                      <Input value={data.partnerEducation} onChange={(e) => set("partnerEducation", e.target.value)} />
                    </Field>
                  </Two>
                  <Field label="Preferred Location">
                    <Input value={data.partnerLocation} onChange={(e) => set("partnerLocation", e.target.value)} />
                  </Field>
                  <Field label="Other expectations">
                    <Textarea rows={3} value={data.partnerOther} onChange={(e) => set("partnerOther", e.target.value)} />
                  </Field>
                  <Field label="Hobbies & Interests">
                    <Input value={data.hobbies} onChange={(e) => set("hobbies", e.target.value)} />
                  </Field>
                  <Field label="About Me">
                    <Textarea rows={4} value={data.aboutMe} onChange={(e) => set("aboutMe", e.target.value)} />
                  </Field>
                  <Two>
                    <Field label="Phone">
                      <Input value={data.contactPhone} onChange={(e) => set("contactPhone", e.target.value)} />
                    </Field>
                    <Field label="Email">
                      <Input type="email" value={data.contactEmail} onChange={(e) => set("contactEmail", e.target.value)} />
                    </Field>
                  </Two>
                </>
              )}

              {step === 5 && (
                <div className="space-y-4 text-sm">
                  <p className="text-muted-foreground">
                    Looks great! Use the buttons above to download your biodata as PDF or PNG, or share it via WhatsApp.
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <Button onClick={() => handleExport("pdf")} disabled={!!exporting}>
                      <Download className="mr-1 h-4 w-4" /> Download PDF
                    </Button>
                    <Button variant="secondary" onClick={() => handleExport("png")} disabled={!!exporting}>
                      <FileImage className="mr-1 h-4 w-4" /> Download PNG
                    </Button>
                    <Button variant="outline" className="col-span-2" onClick={() => shareWhatsApp(data.fullName)}>
                      <Share2 className="mr-1 h-4 w-4" /> Share on WhatsApp
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Your data is saved automatically in this browser. Come back anytime to edit.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-6 flex items-center justify-between">
              <Button variant="ghost" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
                <ArrowLeft className="mr-1 h-4 w-4" /> Back
              </Button>
              <div className="text-xs text-muted-foreground">
                Step {step + 1} of {STEPS.length}
              </div>
              <Button onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))} disabled={step === STEPS.length - 1}>
                Next <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* RIGHT: live preview */}
        <div className="lg:sticky lg:top-[72px] lg:h-[calc(100vh-88px)]">
          <div className="h-full overflow-auto rounded-2xl border bg-secondary/40 p-4 shadow-[var(--shadow-soft)]">
            <div className="mx-auto" style={{ width: "fit-content" }}>
              <div
                ref={previewRef}
                className="origin-top scale-[0.55] sm:scale-[0.7] md:scale-[0.85] lg:scale-[0.7] xl:scale-[0.85] 2xl:scale-100"
                style={{ transformOrigin: "top center" }}
              >
                <div className="shadow-[var(--shadow-elevated)]">
                  <Tpl data={data} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stepper({ step, onStep }: { step: number; onStep: (n: number) => void }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {STEPS.map((s, i) => (
        <button
          key={s}
          onClick={() => onStep(i)}
          className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
            i === step
              ? "bg-primary text-primary-foreground"
              : i < step
                ? "bg-accent/30 text-foreground"
                : "bg-muted text-muted-foreground hover:bg-secondary"
          }`}
        >
          {i + 1}. {s}
        </button>
      ))}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-[12px] font-medium text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}

function Two({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-2 gap-3">{children}</div>;
}

function SelectField({
  value,
  onChange,
  options,
}: {
  value?: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <Select value={value || undefined} onValueChange={onChange}>
      <SelectTrigger>
        <SelectValue placeholder="Select…" />
      </SelectTrigger>
      <SelectContent>
        {options.map((o) => (
          <SelectItem key={o} value={o}>
            {o}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function PhotoUpload({
  value,
  onChange,
  onClear,
}: {
  value?: string;
  onChange: (f?: File) => void;
  onClear: () => void;
}) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div className="flex items-center gap-3">
      <div className="h-20 w-16 overflow-hidden rounded-md border bg-muted">
        {value ? (
          <img src={value} alt="" className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-muted-foreground">No photo</div>
        )}
      </div>
      <div className="flex flex-col gap-1.5">
        <Button type="button" size="sm" variant="outline" onClick={() => ref.current?.click()}>
          <Upload className="mr-1 h-4 w-4" /> {value ? "Replace" : "Upload"} photo
        </Button>
        {value && (
          <button type="button" onClick={onClear} className="text-left text-[11px] text-muted-foreground hover:underline">
            Remove
          </button>
        )}
        <input
          ref={ref}
          type="file"
          accept="image/*"
          hidden
          onChange={(e) => onChange(e.target.files?.[0])}
        />
      </div>
    </div>
  );
}
