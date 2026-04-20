import { calcAge, formatDOB, formatHeight } from "@/lib/biodata";
import { Photo, Row, type TemplateProps } from "./shared";

function Title({ children }: { children: React.ReactNode }) {
  return (
    <h3
      className="mb-2 mt-4 text-[14px] uppercase tracking-[0.32em] text-[#8a6d3b]"
      style={{ fontFamily: "'Fraunces', serif" }}
    >
      {children}
    </h3>
  );
}

export function ElegantSerifTemplate({ data }: TemplateProps) {
  const age = calcAge(data.dateOfBirth);
  return (
    <div
      className="biodata-page"
      style={{
        padding: "20mm",
        background: "#fbf7f0",
        fontFamily: "'Fraunces', Georgia, serif",
        color: "#231a14",
      }}
    >
      <div className="text-center">
        <p className="text-[10px] uppercase tracking-[0.55em] text-[#8a6d3b]">
          —— Marriage Biodata ——
        </p>
        <h1 className="mt-3 text-[44px] font-medium italic leading-tight">
          {data.fullName || "Your Name"}
        </h1>
        <p className="mt-2 text-[14px] italic text-neutral-600">
          {[data.qualification, data.occupation].filter(Boolean).join(" · ")}
        </p>
      </div>

      <div className="mt-6 grid grid-cols-[1fr_auto] gap-8">
        <div>
          <Title>Personal</Title>
          <Row label="Date of Birth" value={formatDOB(data.dateOfBirth)} />
          <Row label="Age" value={age ? `${age} years` : ""} />
          <Row label="Place of Birth" value={data.placeOfBirth} />
          <Row label="Height" value={formatHeight(data.heightCm)} />
          <Row label="Complexion" value={data.complexion} />
          <Row label="Marital Status" value={data.maritalStatus} />
        </div>
        <div
          className="h-[60mm] w-[44mm] overflow-hidden"
          style={{
            border: "1px solid #c9a86a",
            padding: "4px",
            background: "#fff",
          }}
        >
          <Photo src={data.photo} />
        </div>
      </div>

      <Title>Community</Title>
      <Row label="Religion" value={data.religion} />
      <Row label="Caste" value={data.caste} />
      <Row label="Gotra" value={data.gotra} />
      <Row label="Mother Tongue" value={data.motherTongue} />

      <Title>Education & Career</Title>
      <Row label="Qualification" value={data.qualification} />
      <Row label="College" value={data.college} />
      <Row label="Occupation" value={data.occupation} />
      <Row label="Company" value={data.company} />
      <Row label="Income" value={data.income} />

      <Title>Family</Title>
      <Row label="Father" value={data.fatherName} />
      <Row label="Mother" value={data.motherName} />
      <Row label="Siblings" value={data.siblings} />
      <Row label="Family" value={[data.familyType, data.familyStatus].filter(Boolean).join(" · ")} />

      {data.aboutMe && (
        <>
          <Title>About</Title>
          <p className="text-[13px] italic leading-relaxed text-neutral-800">{data.aboutMe}</p>
        </>
      )}

      <Title>Contact</Title>
      <Row label="Phone" value={data.contactPhone} />
      <Row label="Email" value={data.contactEmail} />
      <Row label="Address" value={data.currentAddress} />

      <div className="mt-8 text-center text-[#8a6d3b]">· · ·</div>
    </div>
  );
}
