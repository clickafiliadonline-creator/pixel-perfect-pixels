import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/hero.jpg";

const PRIMARY = "https://commas.com/checkout/LDqKrRvw2wEDP8TTE?affiliate_code=clickafiliadonline18618";
const SECONDARY = "https://commas.com/checkout/nX3E7P6UWajez8u?affiliate_code=clickafiliadonline18618";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Build Your Online Business the Right Way | Commas" },
      { name: "description", content: "A structured, step-by-step path to building a real online business — without the guesswork." },
      { property: "og:title", content: "Build Your Online Business the Right Way" },
      { property: "og:description", content: "A structured, step-by-step path to building a real online business." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const Cta = ({ href = PRIMARY, children = "Get Instant Access" }: { href?: string; children?: string }) => (
  <a href={href} target="_blank" rel="noopener sponsored" className="btn-gold text-lg">
    {children} →
  </a>
);

const Section = ({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) => (
  <section className="mx-auto max-w-5xl px-6 py-20">
    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
    <h2 className="mt-3 font-display text-3xl md:text-5xl">{title}</h2>
    <div className="mt-10">{children}</div>
  </section>
);

function Index() {
  return (
    <main className="font-sans">
      <header className="relative overflow-hidden">
        <img src={hero} alt="" width={1280} height={960} className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
        <div className="relative mx-auto max-w-4xl px-6 py-28 text-center md:py-40">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Independent review & recommendation</p>
          <h1 className="mt-6 font-display text-4xl leading-tight md:text-7xl">
            Stop guessing. Start building an online business with a clear plan.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            A structured program that walks you through the skills, systems and mindset to turn your time online into real, sustainable income.
          </p>
          <div className="mt-10"><Cta /></div>
          <p className="mt-4 text-sm text-muted-foreground">Secure checkout on the official platform</p>
        </div>
      </header>

      <Section eyebrow="Sound familiar?" title="You know there's an opportunity. You just don't know where to start.">
        <div className="grid gap-4 md:grid-cols-2">
          {["Endless free videos that contradict each other", "Starting projects and abandoning them weeks later", "No clear roadmap from zero to first client", "Wanting more freedom but feeling stuck in a 9–5"].map((t) => (
            <div key={t} className="rounded-2xl border bg-card p-6 text-muted-foreground">✕ &nbsp;{t}</div>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-lg">What you really want is simple: a proven direction, focused action, and the confidence that your effort is going somewhere.</p>
      </Section>

      <Section eyebrow="What you get" title="Structure that replaces confusion">
        <div className="grid gap-6 md:grid-cols-3">
          {[["Step-by-step roadmap", "Know exactly what to work on next, in the right order."], ["Practical skills", "Learn the business skills that actually move the needle."], ["Community & support", "Learn alongside others on the same path."]].map(([h, p]) => (
            <div key={h} className="rounded-2xl border bg-card p-8">
              <div className="mb-4 h-1 w-10 rounded bg-primary" />
              <h3 className="font-display text-2xl">{h}</h3>
              <p className="mt-3 text-muted-foreground">{p}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="How it works" title="Four simple steps">
        <ol className="grid gap-6 md:grid-cols-4">
          {["Click the button and enroll on the official checkout", "Get immediate access to the program", "Follow the lessons at your own pace", "Apply what you learn and build momentum"].map((t, i) => (
            <li key={t} className="rounded-2xl border bg-card p-6">
              <span className="font-display text-4xl text-primary">0{i + 1}</span>
              <p className="mt-3">{t}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section eyebrow="Is it right for you?" title="Who this is for">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border bg-card p-8">
            <h3 className="font-display text-2xl text-primary">For you if…</h3>
            <ul className="mt-4 space-y-3">{["You're ready to commit time and effort", "You want structure instead of scattered tips", "You're a beginner or stuck early-stage"].map((t) => <li key={t}>✓ {t}</li>)}</ul>
          </div>
          <div className="rounded-2xl border bg-muted p-8">
            <h3 className="font-display text-2xl">Not for you if…</h3>
            <ul className="mt-4 space-y-3 text-muted-foreground">{["You're looking for overnight riches", "You won't take action on what you learn", "You want a done-for-you system"].map((t) => <li key={t}>✕ {t}</li>)}</ul>
          </div>
        </div>
      </Section>

      <Section eyebrow="Questions" title="Common concerns, answered">
        <div className="space-y-4">
          {[["I have no experience. Can I still do this?", "Yes — the program is built to take you from the fundamentals upward."], ["I don't have much time.", "Lessons are self-paced, so you can progress around your schedule."], ["Will I get guaranteed results?", "No honest program can promise that. Results depend on your effort and consistency."], ["Is checkout secure?", "Yes. Payment is handled on the official platform's secure checkout."]].map(([q, a]) => (
            <details key={q} className="rounded-2xl border bg-card p-6">
              <summary className="cursor-pointer font-semibold">{q}</summary>
              <p className="mt-3 text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </Section>

      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h2 className="font-display text-4xl md:text-5xl">Your next step is one click away.</h2>
        <p className="mt-4 text-lg text-muted-foreground">Choose the option that fits you best.</p>
        <div className="mt-10 flex flex-col items-center gap-4">
          <Cta />
          <a href={SECONDARY} target="_blank" rel="noopener sponsored" className="text-primary underline underline-offset-4">Or see the alternative option</a>
        </div>
      </section>

      <footer className="border-t px-6 py-10 text-center text-xs text-muted-foreground">
        This is an independent affiliate page. We may earn a commission if you purchase through our links, at no extra cost to you. Results vary and are not guaranteed.
      </footer>
    </main>
  );
}
