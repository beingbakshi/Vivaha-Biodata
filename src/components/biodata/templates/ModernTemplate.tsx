import { calcAge, formatDOB, formatHeight } from "@/lib/biodata";
import { Photo, Row, type TemplateProps } from "./shared";

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3
        className="mb-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-neutral-900"
        style={{ fontFamily: "'Fraunces', serif", letterSpacing: "0.25em" }}
      >
        {title}
      </h3>
      <div>{children}</div>
    </div>
  );
}

export function ModernTemplate({ data }: TemplateProps) {
  const age = calcAge(data.dateOfBirth);
  return (
    <div
      className="biodata-page"
      style={{ padding: "16mm", background: "#fff", fontFamily: "'Inter', sans-serif" }}
    >
      <div className="flex items-start justify-between border-b-2 border-neutral-900 pb-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.4em] text-neutral-500">Biodata</p>
          <h1
            className="mt-2 text-[40px] font-light leading-none tracking-tight text-neutral-900"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            {data.fullName || "Your Name"}
          </h1>
          <p className="mt-2 text-sm text-neutral-600">
            {[data.occupation, data.city].filter(Boolean).join(" · ")}
          </p>
        </div>
        <div className="h-28 w-24 overflow-hidden rounded-sm bg-neutral-100">
          <Photo src={data.photo} />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-x-10 gap-y-6">
        <Block title="Personal">
          <Row label="DOB" value={formatDOB(data.dateOfBirth)} labelW={110} />
          <Row label="Age" value={age ? `${age}` : ""} labelW={110} />
          <Row label="Height" value={formatHeight(data.heightCm)} labelW={110} />
          <Row label="Weight" value={data.weight ? `${data.weight} kg` : ""} labelW={110} />
          <Row label="Complexion" value={data.complexion} labelW={110} />
          <Row label="Marital Status" value={data.maritalStatus} labelW={110} />
        </Block>
        <Block title="Community">
          <Row label="Religion" value={data.religion} labelW={110} />
          <Row label="Caste" value={data.caste} labelW={110} />
          <Row label="Sub-Caste" value={data.subCaste} labelW={110} />
          <Row label="Gotra" value={data.gotra} labelW={110} />
          <Row label="Mother Tongue" value={data.motherTongue} labelW={110} />
        </Block>
        <Block title="Education & Work">
          <Row label="Qualification" value={data.qualification} labelW={110} />
          <Row label="Institute" value={data.college} labelW={110} />
          <Row label="Occupation" value={data.occupation} labelW={110} />
          <Row label="Company" value={data.company} labelW={110} />
          <Row label="Income" value={data.income} labelW={110} />
        </Block>
        <Block title="Family">
          <Row label="Father" value={data.fatherName} labelW={110} />
          <Row label="Mother" value={data.motherName} labelW={110} />
          <Row label="Siblings" value={data.siblings} labelW={110} />
          <Row label="Family" value={data.familyType} labelW={110} />
          <Row label="Status" value={data.familyStatus} labelW={110} />
        </Block>
        {data.aboutMe && (
          <Block title="About">
            <p className="text-[13px] leading-relaxed text-neutral-800">{data.aboutMe}</p>
          </Block>
        )}
        {(data.partnerOther || data.partnerAgeRange) && (
          <Block title="Partner Preference">
            <Row label="Age" value={data.partnerAgeRange} labelW={110} />
            <Row label="Height" value={data.partnerHeight} labelW={110} />
            <Row label="Education" value={data.partnerEducation} labelW={110} />
            <Row label="Location" value={data.partnerLocation} labelW={110} />
            {data.partnerOther && (
              <p className="mt-2 text-[13px] text-neutral-700">{data.partnerOther}</p>
            )}
          </Block>
        )}
      </div>

      <div className="mt-8 border-t pt-3 text-[11px] text-neutral-500">
        {data.contactPhone} {data.contactEmail ? `· ${data.contactEmail}` : ""}
      </div>
    </div>
  );
}
