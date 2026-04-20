import { createFileRoute } from "@tanstack/react-router";
import { TemplatesGallery } from "@/components/landing/TemplatesGallery";

export const Route = createFileRoute("/templates")({
  head: () => ({
    meta: [
      { title: "Indian Marriage Biodata Templates — Classic, Modern, Royal | Vivaha" },
      {
        name: "description",
        content:
          "Browse premium Indian biodata templates for marriage. Classic, modern minimal, royal wedding, and photo-centric layouts. Free download.",
      },
      { property: "og:title", content: "Marriage Biodata Templates | Vivaha" },
      {
        property: "og:description",
        content: "Premium Indian biodata templates: Classic, Modern, Royal, Photo-Centric.",
      },
    ],
  }),
  component: TemplatesGallery,
});
