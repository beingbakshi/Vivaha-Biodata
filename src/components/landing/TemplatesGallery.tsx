import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { TEMPLATES } from "@/components/biodata/templates";
import { sampleBiodata } from "@/lib/biodata";
import { saveTemplate } from "@/lib/biodata";
import { SiteFooter, SiteHeader } from "@/components/landing/LandingPage";
import { ArrowRight } from "lucide-react";

export function TemplatesGallery() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-accent">Templates</p>
          <h1 className="mt-3 font-elegant text-4xl font-semibold md:text-5xl">
            Designed for Indian weddings
          </h1>
          <p className="mt-3 text-muted-foreground">
            Pick a layout that matches your style. You can switch templates anytime — your data stays.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {TEMPLATES.map((t) => {
            const Tpl = t.Component;
            return (
              <div key={t.id} className="rounded-2xl border bg-card p-5 shadow-[var(--shadow-soft)]">
                <div className="overflow-hidden rounded-xl bg-secondary/50">
                  <div
                    className="origin-top-left"
                    style={{
                      width: "210mm",
                      transform: "scale(0.42)",
                      transformOrigin: "top left",
                      height: `calc(297mm * 0.42)`,
                    }}
                  >
                    <Tpl data={sampleBiodata} />
                  </div>
                </div>
                <div className="mt-4 flex items-end justify-between gap-3">
                  <div>
                    <div className="text-xs uppercase tracking-[0.25em] text-accent">{t.tag}</div>
                    <h3 className="mt-1 font-classic text-2xl font-semibold">{t.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{t.description}</p>
                  </div>
                  <Link
                    to="/create"
                    onClick={() => saveTemplate(t.id)}
                  >
                    <Button className="rounded-full">
                      Use <ArrowRight className="ml-1 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
