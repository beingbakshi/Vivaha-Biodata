import type { TemplateProps } from "./shared";
import { ClassicTemplate } from "./ClassicTemplate";
import { ModernTemplate } from "./ModernTemplate";
import { RoyalTemplate } from "./RoyalTemplate";
import { PhotoTemplate } from "./PhotoTemplate";
import { ElegantSerifTemplate } from "./ElegantSerifTemplate";
import { PremiumDarkTemplate } from "./PremiumDarkTemplate";
import { HinduKundliTemplate } from "./HinduKundliTemplate";
import { MuslimTemplate } from "./MuslimTemplate";
import { ResumeStyleTemplate } from "./ResumeStyleTemplate";
import { WhatsAppCompactTemplate } from "./WhatsAppCompactTemplate";
import { CardLayoutTemplate } from "./CardLayoutTemplate";

export type { TemplateProps } from "./shared";

export type TemplateId =
  | "classic"
  | "modern"
  | "royal"
  | "photo"
  | "elegant"
  | "dark"
  | "hindu"
  | "muslim"
  | "resume"
  | "whatsapp"
  | "cards";

export type TemplateMeta = {
  id: TemplateId;
  name: string;
  tag: string;
  description: string;
  Component: React.FC<TemplateProps>;
  /** Hex color for tiny preview chip */
  swatch: string;
};

export const TEMPLATES: TemplateMeta[] = [
  {
    id: "classic",
    name: "Classic Indian",
    tag: "Traditional",
    description: "Timeless layout with Sanskrit blessing and gold ornaments.",
    Component: ClassicTemplate,
    swatch: "#fffaf2",
  },
  {
    id: "modern",
    name: "Modern Minimal",
    tag: "Editorial",
    description: "Clean typography, two-column grid, magazine feel.",
    Component: ModernTemplate,
    swatch: "#ffffff",
  },
  {
    id: "royal",
    name: "Royal Wedding",
    tag: "Premium",
    description: "Ornate gold border, regal serif headings, festive palette.",
    Component: RoyalTemplate,
    swatch: "#fdf3da",
  },
  {
    id: "photo",
    name: "Photo-Centric",
    tag: "Modern",
    description: "Bold maroon sidebar with prominent profile photo.",
    Component: PhotoTemplate,
    swatch: "#7a1f2b",
  },
  {
    id: "elegant",
    name: "Elegant Serif",
    tag: "Refined",
    description: "Italic serif typography, generous whitespace, ivory background.",
    Component: ElegantSerifTemplate,
    swatch: "#fbf7f0",
  },
  {
    id: "dark",
    name: "Premium Dark",
    tag: "Luxury",
    description: "Black & gold luxury palette, perfect for premium impressions.",
    Component: PremiumDarkTemplate,
    swatch: "#0e0b08",
  },
  {
    id: "hindu",
    name: "Traditional Hindu",
    tag: "With Kundli",
    description: "Sanskrit terms, Janma Kundli square, festive cream background.",
    Component: HinduKundliTemplate,
    swatch: "#fffaf2",
  },
  {
    id: "muslim",
    name: "Muslim Nikah",
    tag: "Islamic",
    description: "Bismillah header, emerald green accents, Nikah-ready layout.",
    Component: MuslimTemplate,
    swatch: "#0a6b4f",
  },
  {
    id: "resume",
    name: "Professional Resume",
    tag: "Corporate",
    description: "Resume-style two-column layout for working professionals.",
    Component: ResumeStyleTemplate,
    swatch: "#1a1a1a",
  },
  {
    id: "cards",
    name: "Card Layout",
    tag: "Modern",
    description: "Soft card-based UI with pill highlights and warm gradient.",
    Component: CardLayoutTemplate,
    swatch: "#fdf2e9",
  },
  {
    id: "whatsapp",
    name: "WhatsApp Compact",
    tag: "Share Ready",
    description: "Single-page compact layout optimized for WhatsApp sharing.",
    Component: WhatsAppCompactTemplate,
    swatch: "#fff7ed",
  },
];

export function getTemplate(id: string): TemplateMeta {
  return TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0];
}
