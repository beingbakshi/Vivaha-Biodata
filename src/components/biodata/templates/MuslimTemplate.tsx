import { calcAge, formatDOB, formatHeight } from "@/lib/biodata";
import { Photo, Row, type TemplateProps } from "./shared";

function Title({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-2 mt-4">
      <div className="flex items-center gap-2">
        <span className="text-[#0a6b4f]">۞</span>
        <h3
          className="text-[13px] font-semibold uppercase tracking-[0.25em] text-[#0a6b4f]"
          style={{ fontFamily: "'Fraunces', serif" }}
        >
          {children}
        </h3>
        <div className="h-px flex-1 bg-[#0a6b4f]/30" />
      </div>
    </div>
  );
}

export function MuslimTemplate({ data }: TemplateProps) {
  const age = calcAge(data.dateOfBirth);
  return (
    <div
      className="biodata-page"
      style={{
        padding: "16mm",
        background:
          "linear-gradient(180deg,#f4f9f6 0%,#fff 50%)",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div
        className="text-center"
        style={{
          padding: "10px 14px",
          border: "1.5px solid #0a6b4f",
          borderRadius: "8px",
          background: "rgba(10,107,79,0.04)",
        }}
      >
        <p
          className="text-[18px] text-[#0a6b4f]"
          style={{ fontFamily: "'Fraunces', serif" }}
        >
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </p>
        <p className="mt-1 text-[10px] uppercase tracking-[0.4em] text-[#0a6b4f]">
          Nikah Biodata
        </p>
      </div>

      <div className="mt-5 flex gap-6">
        <div
          className="h-[55mm] w-[42mm] shrink-0 overflow-hidden"
          style={{
            border: "3px solid #0a6b4f",
            padding: "3px",
            background: "#fff",
            borderRadius: "6px",
          }}
        >
          <Photo src={data.photo} ring="#e8f1ec" />
        </div>
        <div className="flex-1">
          <h1
            className="text-[30px] font-semibold text-[#0a3d2e]"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            {data.fullName || "Your Name"}
          </h1>
          <p className="mt-1 text-sm text-neutral-600">
            {[data.qualification, data.occupation].filter(Boolean).join(" · ")}
          </p>
          <div className="mt-3">
            <Row label="Date of Birth" value={formatDOB(data.dateOfBirth)} labelW={120} />
            <Row label="Age" value={age ? `${age} years` : ""} labelW={120} />
            <Row label="Height" value={formatHeight(data.heightCm)} labelW={120} />
            <Row label="Complexion" value={data.complexion} labelW={120} />
            <Row label="Marital Status" value={data.maritalStatus} labelW={120} />
          </div>
        </div>
      </div>

      <Title>Religion & Community</Title>
      <Row label="Religion" value={data.religion || "Muslim"} labelW={130} />
      <Row label="Sect / Maslak" value={data.caste} labelW={130} />
      <Row label="Community" value={data.subCaste} labelW={130} />
      <Row label="Mother Tongue" value={data.motherTongue} labelW={130} />

      <Title>Education & Profession</Title>
      <Row label="Qualification" value={data.qualification} labelW={130} />
      <Row label="Institution" value={data.college} labelW={130} />
      <Row label="Profession" value={data.occupation} labelW={130} />
      <Row label="Employer" value={data.company} labelW={130} />
      <Row label="Annual Income" value={data.income} labelW={130} />

      <Title>Family (Khaandan)</Title>
      <Row label="Father (Walid)" value={[data.fatherName, data.fatherOccupation].filter(Boolean).join(" — ")} labelW={130} />
      <Row label="Mother (Walida)" value={[data.motherName, data.motherOccupation].filter(Boolean).join(" — ")} labelW={130} />
      <Row label="Siblings" value={data.siblings} labelW={130} />
      <Row label="Family Type" value={data.familyType} labelW={130} />
      <Row label="Family Status" value={data.familyStatus} labelW={130} />

      {(data.partnerOther || data.partnerAgeRange) && (
        <>
          <Title>Expectations</Title>
          <Row label="Age" value={data.partnerAgeRange} labelW={130} />
          <Row label="Education" value={data.partnerEducation} labelW={130} />
          <Row label="Location" value={data.partnerLocation} labelW={130} />
          {data.partnerOther && (
            <p className="mt-1 text-[13px] leading-relaxed text-neutral-800">{data.partnerOther}</p>
          )}
        </>
      )}

      <Title>Contact</Title>
      <Row label="Address" value={data.currentAddress} labelW={130} />
      <Row label="Phone" value={data.contactPhone} labelW={130} />
      <Row label="Email" value={data.contactEmail} labelW={130} />

      <p className="mt-6 text-center text-[11px] italic text-[#0a6b4f]">
        — Insha'Allah —
      </p>
    </div>
  );
}
