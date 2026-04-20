import { calcAge, formatDOB, formatHeight } from "@/lib/biodata";
import { Photo, Row, type TemplateProps } from "./shared";

function Card({
  title,
  accent = "#7a1f2b",
  children,
}: {
  title: string;
  accent?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="rounded-xl bg-white p-4"
      style={{
        boxShadow: "0 2px 8px rgba(0,0,0,.06), 0 0 0 1px rgba(0,0,0,.04)",
      }}
    >
      <div
        className="mb-2 inline-block text-[11px] font-bold uppercase tracking-[0.28em]"
        style={{ color: accent, fontFamily: "'Fraunces', serif" }}
      >
        {title}
      </div>
      <div>{children}</div>
    </div>
  );
}

export function CardLayoutTemplate({ data }: TemplateProps) {
  const age = calcAge(data.dateOfBirth);
  return (
    <div
      className="biodata-page"
      style={{
        padding: "14mm",
        background:
          "linear-gradient(135deg,#fdf2e9 0%,#f7e7c0 100%)",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div className="mb-4 flex items-center gap-5 rounded-2xl bg-white p-5"
        style={{ boxShadow: "0 4px 14px rgba(122,31,43,.12)" }}
      >
        <div
          className="h-[36mm] w-[36mm] shrink-0 overflow-hidden rounded-2xl"
          style={{ border: "3px solid #b8860b" }}
        >
          <Photo src={data.photo} ring="#fdf2e9" />
        </div>
        <div className="flex-1">
          <p className="text-[10px] uppercase tracking-[0.4em] text-[#b8860b]">
            Marriage Biodata
          </p>
          <h1
            className="mt-1 text-[30px] font-semibold leading-tight text-[#7a1f2b]"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            {data.fullName || "Your Name"}
          </h1>
          <p className="mt-1 text-sm text-neutral-700">
            {[data.occupation, data.city].filter(Boolean).join(" · ")}
          </p>
          <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
            {age && <Pill>{age} years</Pill>}
            {data.heightCm && <Pill>{formatHeight(data.heightCm)}</Pill>}
            {data.religion && <Pill>{data.religion}</Pill>}
            {data.maritalStatus && <Pill>{data.maritalStatus}</Pill>}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Card title="Personal">
          <Row label="DOB" value={formatDOB(data.dateOfBirth)} labelW={100} />
          <Row label="Time" value={data.timeOfBirth} labelW={100} />
          <Row label="Place" value={data.placeOfBirth} labelW={100} />
          <Row label="Complexion" value={data.complexion} labelW={100} />
          <Row label="Body" value={data.bodyType} labelW={100} />
          <Row label="Blood" value={data.bloodGroup} labelW={100} />
        </Card>
        <Card title="Community" accent="#b8860b">
          <Row label="Religion" value={data.religion} labelW={100} />
          <Row label="Caste" value={data.caste} labelW={100} />
          <Row label="Sub-Caste" value={data.subCaste} labelW={100} />
          <Row label="Gotra" value={data.gotra} labelW={100} />
          <Row label="Tongue" value={data.motherTongue} labelW={100} />
        </Card>
        <Card title="Education & Career">
          <Row label="Qualification" value={data.qualification} labelW={100} />
          <Row label="College" value={data.college} labelW={100} />
          <Row label="Occupation" value={data.occupation} labelW={100} />
          <Row label="Company" value={data.company} labelW={100} />
          <Row label="Income" value={data.income} labelW={100} />
        </Card>
        <Card title="Family" accent="#b8860b">
          <Row label="Father" value={data.fatherName} labelW={100} />
          <Row label="Mother" value={data.motherName} labelW={100} />
          <Row label="Siblings" value={data.siblings} labelW={100} />
          <Row label="Type" value={data.familyType} labelW={100} />
          <Row label="Status" value={data.familyStatus} labelW={100} />
        </Card>
        {data.aboutMe && (
          <div className="col-span-2">
            <Card title="About Me">
              <p className="text-[13px] leading-relaxed text-neutral-800">{data.aboutMe}</p>
            </Card>
          </div>
        )}
        <div className="col-span-2">
          <Card title="Contact" accent="#b8860b">
            <Row label="Phone" value={data.contactPhone} labelW={100} />
            <Row label="Email" value={data.contactEmail} labelW={100} />
            <Row label="Address" value={data.currentAddress} labelW={100} />
          </Card>
        </div>
      </div>
    </div>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="rounded-full px-2.5 py-1 text-[11px] font-medium"
      style={{
        background: "rgba(184,134,11,.12)",
        color: "#7a1f2b",
        border: "1px solid rgba(184,134,11,.3)",
      }}
    >
      {children}
    </span>
  );
}
