import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/landing/LandingPage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Free Biodata Maker for Marriage — Premium Indian Templates | Vivaha" },
      {
        name: "description",
        content:
          "Create a beautiful marriage biodata in 3 minutes. Free, premium Indian templates. Download as PDF or PNG, share on WhatsApp instantly.",
      },
      { property: "og:title", content: "Free Biodata Maker for Marriage | Vivaha" },
      {
        property: "og:description",
        content:
          "Premium, print-ready Indian marriage biodata templates. PDF & PNG download, WhatsApp share. 100% free.",
      },
    ],
  }),
  component: LandingPage,
});
