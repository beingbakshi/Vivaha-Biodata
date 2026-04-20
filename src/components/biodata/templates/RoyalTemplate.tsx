import { calcAge, formatDOB, formatHeight } from "@/lib/biodata";
import { Photo, Row, type TemplateProps } from "./shared";

function RoyalBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-3">
      <div className="mb-2 flex items-center gap-2">
        <span className="text-[#b8860b]">❦</span>
        <h3
          className="text-[14px] font-bold uppercase tracking-[0.2em] text-[#7a1f2b]"
          style={{ fontFamily: "'Fraunces', serif" }}
        >
          {title}
        </h3>
        <div className="h-px flex-1 bg-[#b8860b]/40" />
      </div>
      {children}
    </div>
  );
}

export function RoyalTemplate({ data }: TemplateProps) {
  const age = calcAge(data.dateOfBirth);
  return (
    <div
      className="biodata-page"
      style={{
        padding: "0",
        background: "radial-gradient(ellipse at top,#fff8e7 0%,#fdf3da 40%,#f7e7c0 100%)",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div
        style={{
          margin: "10mm",
          padding: "12mm",
          border: "2px solid #b8860b",
          outline: "1px solid #b8860b",
          outlineOffset: "4px",
          background:
            "linear-gradient(180deg,rgba(255,255,255,.7),rgba(255,255,255,.95))",
          minHeight: "calc(297mm - 20mm)",
        }}
      >
        <div className="text-center">
          <div className="text-3xl text-[#b8860b]">⚜ ❦ ⚜</div>
          <p className="mt-2 text-xs uppercase tracking-[0.5em] text-[#7a1f2b]">
            Royal Marriage Biodata
          </p>
          <h1
            className="mt-3 text-[42px] font-bold tracking-wide text-[#7a1f2b]"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            {data.fullName || "Your Name"}
          </h1>
          <div className="mt-3 flex justify-center">
            <div
              className="h-32 w-28 overflow-hidden rounded-sm"
              style={{
                border: "3px solid #b8860b",
                boxShadow: "0 8px 24px rgba(184,134,11,.3)",
              }}
            >
              <Photo src={data.photo} ring="#fbeacb" />
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-x-8">
          <RoyalBlock title="Personal">
            <Row label="Date of Birth" value={formatDOB(data.dateOfBirth)} labelW={120} />
            <Row label="Age" value={age ? `${age} years` : ""} labelW={120} />
            <Row label="Time of Birth" value={data.timeOfBirth} labelW={120} />
            <Row label="Place of Birth" value={data.placeOfBirth} labelW={120} />
            <Row label="Height" value={formatHeight(data.heightCm)} labelW={120} />
            <Row label="Complexion" value={data.complexion} labelW={120} />
          </RoyalBlock>
          <RoyalBlock title="Community">
            <Row label="Religion" value={data.religion} labelW={120} />
            <Row label="Caste" value={data.caste} labelW={120} />
            <Row label="Gotra" value={data.gotra} labelW={120} />
            <Row label="Mother Tongue" value={data.motherTongue} labelW={120} />
            <Row label="Manglik" value={data.manglik} labelW={120} />
            <Row label="Rashi" value={data.rashi} labelW={120} />
          </RoyalBlock>
          <RoyalBlock title="Education & Career">
            <Row label="Qualification" value={data.qualification} labelW={120} />
            <Row label="Occupation" value={data.occupation} labelW={120} />
            <Row label="Company" value={data.company} labelW={120} />
            <Row label="Income" value={data.income} labelW={120} />
          </RoyalBlock>
          <RoyalBlock title="Family">
            <Row label="Father" value={data.fatherName} labelW={120} />
            <Row label="Mother" value={data.motherName} labelW={120} />
            <Row label="Siblings" value={data.siblings} labelW={120} />
            <Row
              label="Family"
              value={[data.familyType, data.familyStatus].filter(Boolean).join(" · ")}
              labelW={120}
            />
          </RoyalBlock>
        </div>

        <div className="mt-6">
          <RoyalBlock title="Contact">
            <Row label="Address" value={data.currentAddress} labelW={120} />
            <Row label="Phone" value={data.contactPhone} labelW={120} />
            <Row label="Email" value={data.contactEmail} labelW={120} />
          </RoyalBlock>
        </div>

        <div className="mt-8 text-center text-2xl text-[#b8860b]">⚜ ❦ ⚜</div>
      </div>
    </div>
  );
}
