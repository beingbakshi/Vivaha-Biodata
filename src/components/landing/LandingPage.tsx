import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Download, FileText, Heart, Share2, Sparkles, Users } from "lucide-react";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 60% at 80% 0%, rgba(237, 216, 165, 0.6), transparent 60%), radial-gradient(50% 50% at 0% 100%, rgba(154, 95, 63, 0.25), transparent 60%)",
          }}
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-medium text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              Trusted by 50,000+ Indian families
            </div>
            <h1 className="mt-5 font-elegant text-5xl font-semibold leading-[1.05] text-foreground md:text-6xl">
              Create a beautiful
              <span className="block text-primary">marriage biodata</span>
              <span className="text-muted-foreground">in 3 minutes.</span>
            </h1>
            <p className="mt-5 max-w-md text-base text-muted-foreground md:text-lg">
              Premium, print-ready biodata templates designed for Indian weddings.
              Fill once, download as PDF or PNG, share on WhatsApp instantly.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/create">
                <Button size="lg" className="h-12 rounded-full px-7 text-base shadow-[var(--shadow-elevated)]">
                  Create my biodata <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/templates">
                <Button size="lg" variant="outline" className="h-12 rounded-full border-primary/30 px-7 text-base">
                  Browse templates
                </Button>
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {["100% Free", "No sign-up needed", "Print-ready A4 PDF", "Mobile friendly"].map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-accent" /> {t}
                </li>
              ))}
            </ul>
          </div>

          <HeroPreview />
        </div>
      </section>

      {/* FEATURES */}
      <section className="border-y border-border/60 bg-cream/60">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-16 md:grid-cols-3">
          {[
            {
              icon: FileText,
              title: "Indian-first templates",
              body: "Classic, royal, and modern layouts crafted for Hindu, Muslim, Sikh and inter-community biodatas.",
            },
            {
              icon: Download,
              title: "Print-ready PDF & PNG",
              body: "Pixel-perfect A4 export. Print at home or send straight to the matchmaker — no design needed.",
            },
            {
              icon: Share2,
              title: "WhatsApp share built-in",
              body: "One tap to send your biodata to family and rishtas. Optimized for mobile viewing.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border bg-background p-6 shadow-[var(--shadow-soft)]"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-classic text-xl font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-accent">How it works</p>
          <h2 className="mt-3 font-elegant text-4xl font-semibold">From details to download in 3 simple steps</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { n: "01", t: "Pick a template", d: "Choose from premium Indian designs — classic, modern, royal." },
            { n: "02", t: "Fill the wizard", d: "Answer simple questions. We auto-format height, age and more." },
            { n: "03", t: "Download & share", d: "Export PDF, PNG, or send on WhatsApp in one tap." },
          ].map((s) => (
            <div key={s.n} className="rounded-2xl border bg-card p-6">
              <div className="font-display text-5xl font-semibold text-accent">{s.n}</div>
              <h3 className="mt-3 font-classic text-xl font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="border-t border-border/60 bg-cream/60">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                quote: "We sent my daughter's biodata to 30 families in one evening. So elegant and easy.",
                name: "Sunita Mehta",
                meta: "Mother of bride · Pune",
              },
              {
                quote: "Way better than the templates I downloaded from Google. Looks like a wedding card.",
                name: "Rohan Iyer",
                meta: "Bangalore",
              },
              {
                quote: "Filled it on my phone in the metro. Pandit ji loved the kundli section.",
                name: "Priya Agarwal",
                meta: "Delhi",
              },
            ].map((t) => (
              <figure key={t.name} className="rounded-2xl border bg-background p-6 shadow-[var(--shadow-soft)]">
                <Heart className="h-5 w-5 text-accent" />
                <blockquote className="mt-3 font-classic text-lg leading-snug text-foreground">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-4 text-sm">
                  <div className="font-medium">{t.name}</div>
                  <div className="text-muted-foreground">{t.meta}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-4 py-20 text-center">
        <Users className="mx-auto h-8 w-8 text-accent" />
        <h2 className="mt-4 font-elegant text-4xl font-semibold md:text-5xl">
          Ready to find the right match?
        </h2>
        <p className="mt-3 text-muted-foreground">Free to use. No watermarks. No login required.</p>
        <div className="mt-8">
          <Link to="/create">
            <Button size="lg" className="h-12 rounded-full px-8 text-base">
              Start building <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

function HeroPreview() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div
        aria-hidden
        className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-accent/20 via-transparent to-primary/10 blur-2xl"
      />
      <div
        className="relative rotate-[-2deg] rounded-2xl border border-accent/30 bg-white p-6 shadow-[var(--shadow-elevated)]"
        style={{ aspectRatio: "210/297" }}
      >
        <div className="flex items-center justify-center gap-3 text-accent">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-accent" />
          <span>❀</span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-accent" />
        </div>
        <h3 className="mt-2 text-center font-royal text-xl font-semibold text-primary">
          ॥ श्री गणेशाय नमः ॥
        </h3>
        <p className="text-center text-[10px] uppercase tracking-[0.3em] text-accent">Marriage Biodata</p>

        <div className="mt-4 flex gap-3">
          <div className="flex-1 space-y-1.5">
            <div className="h-3 w-3/4 rounded bg-primary/80" />
            <div className="h-2 w-1/2 rounded bg-muted" />
            <div className="mt-3 space-y-1">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="flex gap-2">
                  <div className="h-1.5 w-1/3 rounded bg-muted-foreground/40" />
                  <div className="h-1.5 flex-1 rounded bg-muted" />
                </div>
              ))}
            </div>
          </div>
          <div className="h-24 w-20 rounded-md bg-gradient-to-br from-accent/30 to-primary/20 ring-2 ring-accent/40" />
        </div>

        <div className="mt-4 space-y-2">
          {["Personal", "Family", "Education"].map((s) => (
            <div key={s}>
              <div className="h-2 w-20 rounded bg-primary/60" />
              <div className="mt-1 space-y-1">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="flex gap-2">
                    <div className="h-1.5 w-1/4 rounded bg-muted-foreground/40" />
                    <div className="h-1.5 flex-1 rounded bg-muted" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 text-center text-accent">❀ ❀ ❀</div>
      </div>

      <div className="absolute -bottom-4 -right-4 rotate-[6deg] rounded-xl border bg-background px-3 py-2 text-xs font-medium shadow-[var(--shadow-soft)]">
        ✓ Downloaded as PDF
      </div>
    </div>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/40 bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Heart className="h-4 w-4 fill-current" />
          </div>
          <div className="leading-none">
            <div className="font-royal text-lg font-semibold text-primary">Vivaha</div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Biodata</div>
          </div>
        </Link>
        <nav className="hidden items-center gap-7 text-sm md:flex">
          <Link to="/templates" className="text-muted-foreground hover:text-foreground">
            Templates
          </Link>
          <a href="#how" className="text-muted-foreground hover:text-foreground">
            How it works
          </a>
        </nav>
        <Link to="/create">
          <Button size="sm" className="rounded-full">
            Get started
          </Button>
        </Link>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-10 md:flex-row md:items-center">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Heart className="h-3.5 w-3.5 fill-current" />
          </div>
          <span className="font-classic text-base font-semibold text-primary">Vivaha Biodata</span>
        </div>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Vivaha. Made with ♡ for Indian families.
        </p>
      </div>
    </footer>
  );
}
