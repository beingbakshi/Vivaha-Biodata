import { calcAge, formatDOB, formatHeight } from "@/lib/biodata";
import { Photo, Row, type TemplateProps } from "./shared";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-1 mt-2 inline-block border-b-2 border-[#b8860b] pb-0.5 text-[13px] font-semibold uppercase tracking-[0.18em] text-[#7a1f2b]">
      {children}
    </div>
  );
}

export function ClassicTemplate({ data }: TemplateProps) {
  const age = calcAge(data.dateOfBirth);
  return (
    <div
      className="biodata-page"
      style={{
        padding: "18mm",
        fontFamily: "'Inter', sans-serif",
        background: "linear-gradient(180deg,#fffaf2 0%,#fff 40%)",
      }}
    >
      <div className="mb-2 flex items-center justify-center gap-3 text-[#b8860b]">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#b8860b]" />
        <span className="text-2xl">❀</span>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#b8860b]" />
      </div>
      <h1
        className="text-center text-[28px] font-bold tracking-wide text-[#7a1f2b]"
        style={{ fontFamily: "'Fraunces', serif" }}
      >
        ॥ श्री गणेशाय नमः ॥
      </h1>
      <p className="mt-1 text-center text-sm uppercase tracking-[0.4em] text-[#b8860b]">
        Marriage Biodata
      </p>
      <div className="mt-2 mb-6 flex items-center justify-center gap-3 text-[#b8860b]">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#b8860b]" />
        <span className="text-2xl">❀</span>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#b8860b]" />
      </div>

      <div className="flex gap-6">
        <div className="flex-1">
          <h2
            className="text-[26px] font-semibold text-[#7a1f2b]"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            {data.fullName || "Your Name"}
          </h2>
          <p className="mt-1 text-sm text-neutral-600">
            {[data.qualification, data.occupation].filter(Boolean).join(" • ")}
          </p>
          <div className="mt-4 border-t border-[#e7d9b8] pt-3">
            <SectionTitle>Personal Details</SectionTitle>
            <Row label="Date of Birth" value={formatDOB(data.dateOfBirth)} />
            <Row label="Age" value={age ? `${age} years` : ""} />
            <Row label="Time of Birth" value={data.timeOfBirth} />
            <Row label="Place of Birth" value={data.placeOfBirth} />
            <Row label="Height" value={formatHeight(data.heightCm)} />
            <Row label="Weight" value={data.weight ? `${data.weight} kg` : ""} />
            <Row label="Complexion" value={data.complexion} />
            <Row label="Blood Group" value={data.bloodGroup} />
            <Row label="Marital Status" value={data.maritalStatus} />
          </div>
        </div>
        <div className="w-[42mm] shrink-0">
          <div
            className="aspect-[3/4] overflow-hidden rounded-md"
            style={{
              boxShadow: "0 6px 20px rgba(122,31,43,.18)",
              border: "4px solid #fff",
              outline: "1px solid #b8860b",
            }}
          >
            <Photo src={data.photo} />
          </div>
        </div>
      </div>

      <div className="mt-4">
        <SectionTitle>Religion & Community</SectionTitle>
        <Row label="Religion" value={data.religion} />
        <Row label="Caste" value={data.caste} />
        <Row label="Sub-Caste" value={data.subCaste} />
        <Row label="Gotra" value={data.gotra} />
        <Row label="Mother Tongue" value={data.motherTongue} />
      </div>

      <div className="mt-4">
        <SectionTitle>Education & Career</SectionTitle>
        <Row label="Qualification" value={data.qualification} />
        <Row label="Institution" value={data.college} />
        <Row label="Occupation" value={data.occupation} />
        <Row label="Company" value={data.company} />
        <Row label="Annual Income" value={data.income} />
        <Row label="Work Location" value={data.workLocation} />
      </div>

      <div className="mt-4">
        <SectionTitle>Family Details</SectionTitle>
        <Row
          label="Father"
          value={[data.fatherName, data.fatherOccupation].filter(Boolean).join(" — ")}
        />
        <Row
          label="Mother"
          value={[data.motherName, data.motherOccupation].filter(Boolean).join(" — ")}
        />
        <Row label="Siblings" value={data.siblings} />
        <Row label="Family Type" value={data.familyType} />
        <Row label="Family Status" value={data.familyStatus} />
      </div>

      {data.showHoroscope && (
        <div className="mt-4">
          <SectionTitle>Horoscope</SectionTitle>
          <Row label="Rashi" value={data.rashi} />
          <Row label="Nakshatra" value={data.nakshatra} />
          <Row label="Manglik" value={data.manglik} />
        </div>
      )}

      <div className="mt-4">
        <SectionTitle>Contact Details</SectionTitle>
        <Row label="Address" value={data.currentAddress} />
        <Row label="Phone" value={data.contactPhone} />
        <Row label="Email" value={data.contactEmail} />
      </div>

      <div className="mt-6 text-center text-[#b8860b]">❀ ❀ ❀</div>
    </div>
  );
}
