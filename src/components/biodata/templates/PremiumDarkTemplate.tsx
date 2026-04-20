import { calcAge, formatDOB, formatHeight } from "@/lib/biodata";
import { Photo, Row, type TemplateProps } from "./shared";

function DarkRow({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div className="grid grid-cols-[120px_1fr] gap-3 py-1.5 text-[13px]">
      <div className="text-[#d4af37]/90">{label}</div>
      <div className="text-neutral-100">{value}</div>
    </div>
  );
}

function Title({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="mb-2 mt-4 text-[12px] font-semibold uppercase tracking-[0.32em] text-[#d4af37]"
      style={{ fontFamily: "'Fraunces', serif" }}
    >
      {children}
    </div>
  );
}

export function PremiumDarkTemplate({ data }: TemplateProps) {
  const age = calcAge(data.dateOfBirth);
  return (
    <div
      className="biodata-page"
      style={{
        padding: "16mm",
        background:
          "linear-gradient(180deg,#0e0b08 0%,#1a1410 40%,#0e0b08 100%)",
        color: "#f3f0e8",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div className="flex items-center gap-6 border-b border-[#d4af37]/30 pb-5">
        <div
          className="h-32 w-28 shrink-0 overflow-hidden rounded-sm"
          style={{
            border: "2px solid #d4af37",
            boxShadow: "0 8px 24px rgba(212,175,55,.25)",
          }}
        >
          <Photo src={data.photo} ring="#1a1410" />
        </div>
        <div className="flex-1">
          <p className="text-[10px] uppercase tracking-[0.5em] text-[#d4af37]">
            Marriage Biodata
          </p>
          <h1
            className="mt-2 text-[36px] font-semibold leading-tight"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            {data.fullName || "Your Name"}
          </h1>
          <p className="mt-1 text-sm text-[#d4af37]/80">
            {[data.occupation, data.company].filter(Boolean).join(" · ")}
          </p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-x-10">
        <div>
          <Title>Personal</Title>
          <DarkRow label="DOB" value={formatDOB(data.dateOfBirth)} />
          <DarkRow label="Age" value={age ? `${age} years` : ""} />
          <DarkRow label="Place" value={data.placeOfBirth} />
          <DarkRow label="Height" value={formatHeight(data.heightCm)} />
          <DarkRow label="Weight" value={data.weight ? `${data.weight} kg` : ""} />
          <DarkRow label="Complexion" value={data.complexion} />
          <DarkRow label="Status" value={data.maritalStatus} />
        </div>
        <div>
          <Title>Community</Title>
          <DarkRow label="Religion" value={data.religion} />
          <DarkRow label="Caste" value={data.caste} />
          <DarkRow label="Gotra" value={data.gotra} />
          <DarkRow label="Mother Tongue" value={data.motherTongue} />
          {data.showHoroscope && (
            <>
              <DarkRow label="Rashi" value={data.rashi} />
              <DarkRow label="Nakshatra" value={data.nakshatra} />
              <DarkRow label="Manglik" value={data.manglik} />
            </>
          )}
        </div>
        <div>
          <Title>Education & Career</Title>
          <DarkRow label="Qualification" value={data.qualification} />
          <DarkRow label="College" value={data.college} />
          <DarkRow label="Company" value={data.company} />
          <DarkRow label="Income" value={data.income} />
          <DarkRow label="Work Loc" value={data.workLocation} />
        </div>
        <div>
          <Title>Family</Title>
          <DarkRow label="Father" value={data.fatherName} />
          <DarkRow label="Mother" value={data.motherName} />
          <DarkRow label="Siblings" value={data.siblings} />
          <DarkRow label="Type" value={data.familyType} />
          <DarkRow label="Status" value={data.familyStatus} />
        </div>
      </div>

      {data.aboutMe && (
        <>
          <Title>About</Title>
          <p className="text-[13px] leading-relaxed text-neutral-200">{data.aboutMe}</p>
        </>
      )}

      <div className="mt-6 border-t border-[#d4af37]/30 pt-3 text-[11px] text-neutral-400">
        {data.contactPhone} {data.contactEmail ? `· ${data.contactEmail}` : ""}
      </div>
    </div>
  );
}
