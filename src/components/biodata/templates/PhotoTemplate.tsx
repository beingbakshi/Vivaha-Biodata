import { calcAge, formatDOB, formatHeight } from "@/lib/biodata";
import { Photo, Row, type TemplateProps } from "./shared";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-1 mt-2 inline-block border-b-2 border-[#b8860b] pb-0.5 text-[13px] font-semibold uppercase tracking-[0.18em] text-[#7a1f2b]">
      {children}
    </div>
  );
}

function SidebarRow({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.3em] text-[#f3d77d]/80">{label}</div>
      <div className="text-[14px] text-white">{value}</div>
    </div>
  );
}

export function PhotoTemplate({ data }: TemplateProps) {
  const age = calcAge(data.dateOfBirth);
  return (
    <div className="biodata-page" style={{ padding: 0, fontFamily: "'Inter', sans-serif" }}>
      <div className="grid h-full grid-cols-[40%_60%]" style={{ minHeight: "297mm" }}>
        <div
          className="relative"
          style={{
            background: "linear-gradient(180deg,#7a1f2b 0%,#5a1620 100%)",
            color: "#fff",
            padding: "16mm 12mm",
          }}
        >
          <div
            className="mx-auto aspect-square w-full overflow-hidden rounded-full"
            style={{
              border: "4px solid #d4af37",
              boxShadow: "0 12px 30px rgba(0,0,0,.3)",
            }}
          >
            <Photo src={data.photo} ring="#5a1620" rounded="rounded-full" />
          </div>
          <h1
            className="mt-6 text-center text-[26px] font-semibold leading-tight"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            {data.fullName || "Your Name"}
          </h1>
          <p className="mt-1 text-center text-sm text-[#f3d77d]">{data.occupation}</p>
          <div className="mt-6 space-y-3 text-[13px]">
            <SidebarRow label="Age" value={age ? `${age} years` : ""} />
            <SidebarRow label="Height" value={formatHeight(data.heightCm)} />
            <SidebarRow label="Religion" value={data.religion} />
            <SidebarRow label="Caste" value={data.caste} />
            <SidebarRow label="Mother Tongue" value={data.motherTongue} />
            <SidebarRow label="City" value={data.city} />
          </div>
          <div className="mt-8 border-t border-[#d4af37]/40 pt-4 text-[12px]">
            <p className="font-medium text-[#f3d77d]">Contact</p>
            <p>{data.contactPhone}</p>
            <p>{data.contactEmail}</p>
          </div>
        </div>

        <div className="p-[14mm]">
          <SectionTitle>Personal</SectionTitle>
          <Row label="Date of Birth" value={formatDOB(data.dateOfBirth)} />
          <Row label="Place of Birth" value={data.placeOfBirth} />
          <Row label="Complexion" value={data.complexion} />
          <Row label="Body Type" value={data.bodyType} />
          <Row label="Marital Status" value={data.maritalStatus} />

          <div className="mt-4">
            <SectionTitle>Education & Career</SectionTitle>
            <Row label="Qualification" value={data.qualification} />
            <Row label="Institution" value={data.college} />
            <Row label="Company" value={data.company} />
            <Row label="Income" value={data.income} />
          </div>

          <div className="mt-4">
            <SectionTitle>Family</SectionTitle>
            <Row label="Father" value={data.fatherName} />
            <Row label="Mother" value={data.motherName} />
            <Row label="Siblings" value={data.siblings} />
            <Row label="Family Type" value={data.familyType} />
          </div>

          {data.aboutMe && (
            <div className="mt-4">
              <SectionTitle>About</SectionTitle>
              <p className="text-[13px] leading-relaxed text-neutral-800">{data.aboutMe}</p>
            </div>
          )}

          {data.partnerOther && (
            <div className="mt-4">
              <SectionTitle>Partner Preference</SectionTitle>
              <p className="text-[13px] leading-relaxed text-neutral-800">{data.partnerOther}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
