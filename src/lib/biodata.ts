import { z } from "zod";

export const biodataSchema = z.object({
  // Personal
  fullName: z.string().trim().min(1, "Required").max(80),
  gender: z.enum(["Male", "Female", "Other"]).or(z.literal("")),
  dateOfBirth: z.string(),
  timeOfBirth: z.string().optional(),
  placeOfBirth: z.string().optional(),
  heightCm: z.string(),
  weight: z.string().optional(),
  bloodGroup: z.string().optional(),
  complexion: z.string().optional(),
  bodyType: z.string().optional(),
  maritalStatus: z.string().optional(),

  // Religion
  religion: z.string().optional(),
  caste: z.string().optional(),
  subCaste: z.string().optional(),
  gotra: z.string().optional(),
  motherTongue: z.string().optional(),

  // Location
  currentAddress: z.string().optional(),
  permanentAddress: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),

  // Education & Career
  qualification: z.string().optional(),
  college: z.string().optional(),
  occupation: z.string().optional(),
  company: z.string().optional(),
  income: z.string().optional(),
  workLocation: z.string().optional(),

  // Family
  fatherName: z.string().optional(),
  fatherOccupation: z.string().optional(),
  motherName: z.string().optional(),
  motherOccupation: z.string().optional(),
  siblings: z.string().optional(),
  familyType: z.string().optional(),
  familyStatus: z.string().optional(),

  // Horoscope
  showHoroscope: z.boolean().optional(),
  rashi: z.string().optional(),
  nakshatra: z.string().optional(),
  manglik: z.string().optional(),

  // Partner Preferences
  partnerAgeRange: z.string().optional(),
  partnerHeight: z.string().optional(),
  partnerReligion: z.string().optional(),
  partnerEducation: z.string().optional(),
  partnerLocation: z.string().optional(),
  partnerOther: z.string().optional(),

  // Extras
  hobbies: z.string().optional(),
  aboutMe: z.string().optional(),

  // Media (data URL)
  photo: z.string().optional(),

  // Contact
  contactPhone: z.string().optional(),
  contactEmail: z.string().optional(),
});

export type Biodata = z.infer<typeof biodataSchema>;

export const emptyBiodata: Biodata = {
  fullName: "",
  gender: "",
  dateOfBirth: "",
  timeOfBirth: "",
  placeOfBirth: "",
  heightCm: "",
  weight: "",
  bloodGroup: "",
  complexion: "",
  bodyType: "",
  maritalStatus: "Never Married",
  religion: "Hindu",
  caste: "",
  subCaste: "",
  gotra: "",
  motherTongue: "",
  currentAddress: "",
  permanentAddress: "",
  city: "",
  state: "",
  country: "India",
  qualification: "",
  college: "",
  occupation: "",
  company: "",
  income: "",
  workLocation: "",
  fatherName: "",
  fatherOccupation: "",
  motherName: "",
  motherOccupation: "",
  siblings: "",
  familyType: "Nuclear",
  familyStatus: "Middle Class",
  showHoroscope: false,
  rashi: "",
  nakshatra: "",
  manglik: "No",
  partnerAgeRange: "",
  partnerHeight: "",
  partnerReligion: "",
  partnerEducation: "",
  partnerLocation: "",
  partnerOther: "",
  hobbies: "",
  aboutMe: "",
  photo: "",
  contactPhone: "",
  contactEmail: "",
};

export const sampleBiodata: Biodata = {
  ...emptyBiodata,
  fullName: "Aarav Sharma",
  gender: "Male",
  dateOfBirth: "1996-08-14",
  timeOfBirth: "06:42",
  placeOfBirth: "Jaipur, Rajasthan",
  heightCm: "178",
  weight: "72",
  bloodGroup: "B+",
  complexion: "Wheatish",
  bodyType: "Athletic",
  maritalStatus: "Never Married",
  religion: "Hindu",
  caste: "Brahmin",
  subCaste: "Gaur",
  gotra: "Kashyap",
  motherTongue: "Hindi",
  currentAddress: "B-204, Lotus Residency, Bandra West, Mumbai",
  permanentAddress: "House No. 42, Civil Lines, Jaipur, Rajasthan",
  city: "Mumbai",
  state: "Maharashtra",
  country: "India",
  qualification: "B.Tech (Computer Science), MBA",
  college: "IIT Delhi & IIM Bangalore",
  occupation: "Senior Product Manager",
  company: "Microsoft India",
  income: "₹38 LPA",
  workLocation: "Mumbai",
  fatherName: "Mr. Rajesh Sharma",
  fatherOccupation: "Retired Bank Manager",
  motherName: "Mrs. Sunita Sharma",
  motherOccupation: "Homemaker",
  siblings: "1 elder sister (married)",
  familyType: "Nuclear",
  familyStatus: "Upper Middle Class",
  showHoroscope: true,
  rashi: "Vrishabha (Taurus)",
  nakshatra: "Rohini",
  manglik: "No",
  partnerAgeRange: "25 - 30 years",
  partnerHeight: "5'3\" - 5'8\"",
  partnerReligion: "Hindu",
  partnerEducation: "Graduate or above",
  partnerLocation: "Mumbai / Delhi / Bangalore",
  partnerOther: "Family-oriented, kind-hearted, working professional preferred.",
  hobbies: "Reading, trekking, classical music, cooking",
  aboutMe:
    "A passionate technologist and product builder with strong family values. I enjoy travel, philosophy, and quiet weekend mornings with a good book.",
  contactPhone: "+91 98XXXXXX12",
  contactEmail: "aarav.sharma@example.com",
};

export function calcAge(dob: string): number | null {
  if (!dob) return null;
  const d = new Date(dob);
  if (isNaN(d.getTime())) return null;
  const diff = Date.now() - d.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
}

export function cmToFtIn(cm: string | number): string {
  const n = typeof cm === "string" ? parseFloat(cm) : cm;
  if (!n || isNaN(n)) return "";
  const totalIn = n / 2.54;
  const ft = Math.floor(totalIn / 12);
  const inch = Math.round(totalIn - ft * 12);
  return `${ft}'${inch}"`;
}

export function formatHeight(cm: string): string {
  if (!cm) return "";
  const ftIn = cmToFtIn(cm);
  return ftIn ? `${cm} cm (${ftIn})` : `${cm} cm`;
}

export function formatDOB(dob: string): string {
  if (!dob) return "";
  const d = new Date(dob);
  if (isNaN(d.getTime())) return dob;
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

const STORAGE_KEY = "biodata.draft.v1";
const TEMPLATE_KEY = "biodata.template.v1";

export function saveDraft(data: Biodata) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    /* ignore */
  }
}

export function loadDraft(): Biodata | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return { ...emptyBiodata, ...JSON.parse(raw) };
  } catch {
    return null;
  }
}

export function saveTemplate(id: string) {
  try {
    localStorage.setItem(TEMPLATE_KEY, id);
  } catch {
    /* ignore */
  }
}

export function loadTemplate(): string | null {
  try {
    return localStorage.getItem(TEMPLATE_KEY);
  } catch {
    return null;
  }
}
