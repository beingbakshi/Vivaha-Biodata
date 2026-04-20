import { calcAge, formatDOB, formatHeight } from "@/lib/biodata";
import { Photo, Row, type TemplateProps } from "./shared";

const HOUSES = [
  "Lagna (1)", "Dhana (2)", "Sahaja (3)", "Sukha (4)",
  "Putra (5)", "Roga (6)", "Yuvati (7)", "Randhra (8)",
  "Dharma (9)", "Karma (10)", "Labha (11)", "Vyaya (12)",
];

function KundliSquare() {
  // North Indian style kundli grid (12 houses)
  return (
    <div
      className="relative mx-auto"
      style={{ width: "60mm", height: "60mm", border: "1.5px solid #7a1f2b" }}
    >
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
        <line x1="0" y1="0" x2="200" y2="200" stroke="#7a1f2b" strokeWidth="1.5" />
        <line x1="200" y1="0" x2="0" y2="200" stroke="#7a1f2b" strokeWidth="1.5" />
        <line x1="100" y1="0" x2="0" y2="100" stroke="#7a1f2b" strokeWidth="1.5" />
        <line x1="100" y1="0" x2="200" y2="100" stroke="#7a1f2b" strokeWidth="1.5" />
        <line x1="0" y1="100" x2="100" y2="200" stroke="#7a1f2b" strokeWidth="1.5" />
        <line x1="200" y1="100" x2="100" y2="200" stroke="#7a1f2b" strokeWidth="1.5" />
      </svg>
      <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 text-[8px] text-[#7a1f2b]/70">
        {HOUSES.slice(0, 9).map((_, i) => (
          <div key={i} className="flex items-center justify-center">{i + 1}</div>
        ))}
      </div>
    </div>
  );
}

function Title({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="mb-1 mt-3 text-[13px] font-semibold uppercase tracking-[0.2em] text-[#7a1f2b]"
      style={{ fontFamily: "'Fraunces', serif" }}
    >
      {children}
      <div className="mt-0.5 h-px bg-[#b8860b]/50" />
    </div>
  );
}

export function HinduKundliTemplate({ data }: TemplateProps) {
  const age = calcAge(data.dateOfBirth);
  return (
    <div
      className="biodata-page"
      style={{
        padding: "14mm",
        background: "#fffaf2",
        fontFamily: "'Inter', sans-serif",
        backgroundImage:
          "radial-gradient(circle at 20px 20px, rgba(184,134,11,.08) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      }}
    >
      <div
        className="text-center"
        style={{
          padding: "10px",
          border: "2px double #b8860b",
        }}
      >
        <p className="text-[#7a1f2b] text-2xl" style={{ fontFamily: "'Fraunces', serif" }}>
          ॥ श्री गणेशाय नमः ॥
        </p>
        <h1
          className="mt-2 text-[30px] font-bold text-[#7a1f2b]"
          style={{ fontFamily: "'Fraunces', serif" }}
        >
          {data.fullName || "Your Name"}
        </h1>
        <p className="text-xs uppercase tracking-[0.4em] text-[#b8860b]">Vivah Biodata</p>
      </div>

      <div className="mt-5 grid grid-cols-[1fr_60mm] gap-5">
        <div>
          <Title>Vyaktigat Vivran (Personal)</Title>
          <Row label="Janma Tithi" value={formatDOB(data.dateOfBirth)} labelW={130} />
          <Row label="Aayu" value={age ? `${age} varsh` : ""} labelW={130} />
          <Row label="Janma Samay" value={data.timeOfBirth} labelW={130} />
          <Row label="Janma Sthan" value={data.placeOfBirth} labelW={130} />
          <Row label="Lambai" value={formatHeight(data.heightCm)} labelW={130} />
          <Row label="Rang-Roop" value={data.complexion} labelW={130} />
          <Row label="Rakt Samuh" value={data.bloodGroup} labelW={130} />
        </div>
        <div className="flex flex-col items-center">
          <div
            className="h-[44mm] w-[36mm] overflow-hidden"
            style={{ border: "3px solid #b8860b", padding: "2px", background: "#fff" }}
          >
            <Photo src={data.photo} />
          </div>
        </div>
      </div>

      <Title>Dharm evam Samaj</Title>
      <Row label="Dharm" value={data.religion} labelW={130} />
      <Row label="Jaati" value={data.caste} labelW={130} />
      <Row label="Up-jaati" value={data.subCaste} labelW={130} />
      <Row label="Gotra" value={data.gotra} labelW={130} />
      <Row label="Matra Bhasha" value={data.motherTongue} labelW={130} />

      <div className="mt-3 grid grid-cols-[1fr_auto] gap-5">
        <div>
          <Title>Janma Kundli</Title>
          <Row label="Rashi" value={data.rashi} labelW={130} />
          <Row label="Nakshatra" value={data.nakshatra} labelW={130} />
          <Row label="Manglik" value={data.manglik} labelW={130} />
          <Row label="Gana" value={data.showHoroscope ? "Dev" : ""} labelW={130} />
        </div>
        <div className="pt-6">
          <KundliSquare />
          <p className="mt-1 text-center text-[10px] uppercase tracking-[0.25em] text-[#7a1f2b]">
            Janma Kundli
          </p>
        </div>
      </div>

      <Title>Shiksha evam Vyavsay</Title>
      <Row label="Shiksha" value={data.qualification} labelW={130} />
      <Row label="Mahavidyalaya" value={data.college} labelW={130} />
      <Row label="Vyavsay" value={data.occupation} labelW={130} />
      <Row label="Sansthan" value={data.company} labelW={130} />
      <Row label="Vaarshik Aay" value={data.income} labelW={130} />

      <Title>Parivarik Vivran</Title>
      <Row label="Pita ji" value={data.fatherName} labelW={130} />
      <Row label="Mata ji" value={data.motherName} labelW={130} />
      <Row label="Bhai-Behen" value={data.siblings} labelW={130} />
      <Row label="Parivar" value={[data.familyType, data.familyStatus].filter(Boolean).join(" · ")} labelW={130} />

      <Title>Sampark</Title>
      <Row label="Pata" value={data.currentAddress} labelW={130} />
      <Row label="Doorbhash" value={data.contactPhone} labelW={130} />
      <Row label="E-mail" value={data.contactEmail} labelW={130} />
    </div>
  );
}
