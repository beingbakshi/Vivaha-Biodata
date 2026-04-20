import { calcAge, formatDOB, formatHeight } from "@/lib/biodata";
import { Photo, Row, type TemplateProps } from "./shared";

function Title({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mt-5 mb-1 border-b border-neutral-300 pb-1 text-[12px] font-bold uppercase tracking-[0.2em] text-neutral-800">
      {children}
    </h3>
  );
}

export function ResumeStyleTemplate({ data }: TemplateProps) {
  const age = calcAge(data.dateOfBirth);
  return (
    <div
      className="biodata-page"
      style={{
        padding: "16mm 18mm",
        background: "#fff",
        fontFamily: "'Inter', sans-serif",
        color: "#1a1a1a",
      }}
    >
      <div className="flex items-start justify-between gap-6 border-b-4 border-neutral-900 pb-4">
        <div className="flex-1">
          <h1
            className="text-[36px] font-bold leading-tight text-neutral-900"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            {data.fullName || "Your Name"}
          </h1>
          <p className="mt-1 text-[14px] uppercase tracking-[0.2em] text-neutral-700">
            {data.occupation || "Occupation"} {data.company ? `· ${data.company}` : ""}
          </p>
          <p className="mt-2 text-[12px] text-neutral-600">
            {data.contactPhone} {data.contactEmail ? `· ${data.contactEmail}` : ""}
            {data.city ? ` · ${data.city}` : ""}
          </p>
        </div>
        <div className="h-24 w-20 overflow-hidden rounded-sm border border-neutral-300">
          <Photo src={data.photo} ring="#f5f5f5" />
        </div>
      </div>

      <div className="grid grid-cols-[180px_1fr] gap-8">
        <div>
          <Title>Profile</Title>
          <div className="space-y-1.5 text-[12px]">
            <div><span className="text-neutral-500">DOB:</span> {formatDOB(data.dateOfBirth)}</div>
            {age && <div><span className="text-neutral-500">Age:</span> {age}</div>}
            <div><span className="text-neutral-500">Height:</span> {formatHeight(data.heightCm)}</div>
            <div><span className="text-neutral-500">Status:</span> {data.maritalStatus}</div>
            <div><span className="text-neutral-500">Religion:</span> {data.religion}</div>
            <div><span className="text-neutral-500">Caste:</span> {data.caste}</div>
            <div><span className="text-neutral-500">Tongue:</span> {data.motherTongue}</div>
          </div>

          <Title>Contact</Title>
          <div className="space-y-1 text-[12px] text-neutral-700">
            <div>{data.contactPhone}</div>
            <div className="break-words">{data.contactEmail}</div>
            <div>{data.city}{data.state ? `, ${data.state}` : ""}</div>
          </div>

          {data.hobbies && (
            <>
              <Title>Interests</Title>
              <p className="text-[12px] text-neutral-700">{data.hobbies}</p>
            </>
          )}
        </div>

        <div>
          {data.aboutMe && (
            <>
              <Title>About</Title>
              <p className="text-[13px] leading-relaxed text-neutral-800">{data.aboutMe}</p>
            </>
          )}

          <Title>Education</Title>
          <Row label="Qualification" value={data.qualification} />
          <Row label="Institution" value={data.college} />

          <Title>Career</Title>
          <Row label="Occupation" value={data.occupation} />
          <Row label="Company" value={data.company} />
          <Row label="Income" value={data.income} />
          <Row label="Location" value={data.workLocation} />

          <Title>Family</Title>
          <Row label="Father" value={[data.fatherName, data.fatherOccupation].filter(Boolean).join(" — ")} />
          <Row label="Mother" value={[data.motherName, data.motherOccupation].filter(Boolean).join(" — ")} />
          <Row label="Siblings" value={data.siblings} />
          <Row label="Family" value={[data.familyType, data.familyStatus].filter(Boolean).join(" · ")} />

          {data.partnerOther && (
            <>
              <Title>Partner Preference</Title>
              <p className="text-[13px] leading-relaxed text-neutral-800">{data.partnerOther}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
