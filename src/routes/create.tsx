import { createFileRoute } from "@tanstack/react-router";
import { BiodataBuilder } from "@/components/biodata/BiodataBuilder";

export const Route = createFileRoute("/create")({
  head: () => ({
    meta: [
      { title: "Create Your Marriage Biodata — Live Preview & PDF Download | Vivaha" },
      {
        name: "description",
        content:
          "Build your Indian marriage biodata with a guided multi-step wizard. Live preview, instant PDF/PNG download, WhatsApp share.",
      },
      { property: "og:title", content: "Build Your Biodata — Vivaha" },
      {
        property: "og:description",
        content: "Multi-step biodata wizard with live preview and instant PDF download.",
      },
    ],
  }),
  component: BiodataBuilder,
});
