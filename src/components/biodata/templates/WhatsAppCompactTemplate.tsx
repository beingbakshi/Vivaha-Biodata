import { calcAge, formatDOB, formatHeight } from "@/lib/biodata";
import { Photo, Row, type TemplateProps } from "./shared";

/**
 * Compact single-page layout that fits all key info into roughly half of A4 —
 * ideal for sharing on WhatsApp where small file size and easy scanning matter.
 */
export function WhatsAppCompactTemplate({ data }: TemplateProps) {
  const age = calcAge(data.dateOfBirth);
  return (
    <div
      className="biodata-page"
      style={{
        padding: "10mm 12mm",
        background:
          "linear-gradient(135deg,#fff7ed 0%,#fffaf2 50%,#fef3e2 100%)",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div
        style={{
          border: "1.5px solid #b8860b",
          borderRadius: "12px",
          padding: "10mm",
          background: "#fff",
        }}
      >
        <div className="mb-3 flex items-center justify-between border-b border-[#b8860b]/30 pb-3">
          <div>
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#b8860b]">
              Marriage Biodata
            </p>
            <h1
              className="mt-1 text-[24px] font-bold leading-tight text-[#7a1f2b]"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              {data.fullName || "Your Name"}
            </h1>
          </div>
          <div
            className="h-[28mm] w-[22mm] overflow-hidden rounded-md"
            style={{ border: "2px solid #b8860b", padding: "2px", background: "#fff" }}
          >
            <Photo src={data.photo} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-5">
          <div>
            <Heading>Personal</Heading>
            <Mini label="DOB" value={formatDOB(data.dateOfBirth)} />
            <Mini label="Age" value={age ? `${age} yrs` : ""} />
            <Mini label="Height" value={formatHeight(data.heightCm)} />
            <Mini label="Complexion" value={data.complexion} />
            <Mini label="Status" value={data.maritalStatus} />

            <Heading>Community</Heading>
            <Mini label="Religion" value={data.religion} />
            <Mini label="Caste" value={data.caste} />
            <Mini label="Gotra" value={data.gotra} />
            <Mini label="Tongue" value={data.motherTongue} />
          </div>
          <div>
            <Heading>Education & Career</Heading>
            <Mini label="Qual." value={data.qualification} />
            <Mini label="Job" value={data.occupation} />
            <Mini label="Company" value={data.company} />
            <Mini label="Income" value={data.income} />
            <Mini label="City" value={data.workLocation || data.city} />

            <Heading>Family</Heading>
            <Mini label="Father" value={data.fatherName} />
            <Mini label="Mother" value={data.motherName} />
            <Mini label="Siblings" value={data.siblings} />
            <Mini label="Type" value={data.familyType} />
          </div>
        </div>

        <div className="mt-3 rounded-md bg-[#fff7ed] p-2.5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#7a1f2b]">
            Contact
          </p>
          <p className="mt-1 text-[12px] text-neutral-800">
            📞 {data.contactPhone || "—"} {data.contactEmail ? `· ✉ ${data.contactEmail}` : ""}
          </p>
          {data.currentAddress && (
            <p className="text-[11px] text-neutral-600">📍 {data.currentAddress}</p>
          )}
        </div>
      </div>
    </div>
  );
}

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="mb-1 mt-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#7a1f2b]"
      style={{ fontFamily: "'Fraunces', serif" }}
    >
      {children}
    </div>
  );
}

function Mini({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div className="grid grid-cols-[60px_1fr] gap-2 py-0.5 text-[11.5px] leading-snug">
      <div className="text-neutral-500">{label}</div>
      <div className="text-neutral-900">{value}</div>
    </div>
  );
}

/* Suppress unused import warning */
void Row;
