import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import hero from "@/assets/hero.jpg";

const VIP_CHECKOUT = "https://commas.com/checkout/LDqKrRvw2wEDP8TTE?affiliate_code=clickafiliadonline18618";
const GA_CHECKOUT = "https://commas.com/checkout/nX3E7P6UWajez8u?affiliate_code=clickafiliadonline18618";
const VIP_DUO_CHECKOUT = "https://commas.com/checkout/kqRN5Y6tNYSrv?affiliate_code=clickafiliadonline18618";
const YACHT_CHECKOUT = "https://commas.com/checkout/70RYwfWmRO2gRcpVa?affiliate_code=clickafiliadonline18618";
const YACHT_DUO_CHECKOUT = "https://commas.com/checkout/B4wVo28jwNbZC1nf?affiliate_code=clickafiliadonline18618";
const OFFICIAL = "https://epicmarketingsummit.com/#tickets";

const EXTRA_TICKETS: [string, string][] = [
  ["2 VIP Tickets (Bring a Partner) — $1,497", VIP_DUO_CHECKOUT],
  ["The Entrepreneur Yacht Ticket — $427", YACHT_CHECKOUT],
  ["2 Yacht Tickets (Bring a Partner) — $647", YACHT_DUO_CHECKOUT],
];

/* ------------------------------------------------------------------ */
/* FOTO DO IATE (fundo da última dobra)                                */
/* Coloque UMA imagem (ou mais) em  src/assets/yacht/                  */
/* ex.: src/assets/yacht/yacht-1.jpg  (jpg, jpeg, png ou webp)         */
/* A primeira em ordem alfabética é usada. Se a pasta estiver vazia,   */
/* o build NÃO quebra: usa a imagem do hero como fallback.             */
/* ------------------------------------------------------------------ */
const yachtImgs = import.meta.glob("../assets/yacht/*.{jpg,jpeg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const yachtBg: string = Object.keys(yachtImgs).sort().map((k) => yachtImgs[k])[0] ?? hero;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EPIC Marketing Summit 2027 Review | Jan 19-20, Miami" },
      { name: "description", content: "Independent review of EPIC Marketing Summit 2027 — two days of AI marketing, high-ROI funnels and vibe coding at The LAB Miami, January 19-20, 2027." },
      { property: "og:title", content: "EPIC Marketing Summit 2027 — Jan 19-20, Miami" },
      { property: "og:description", content: "AI marketing, funnels with insane ROI, one-to-many selling and 7-figure networking. Independent review and tickets." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const CtaPair = () => (
  <div className="flex flex-col items-center gap-4">
    <a href={VIP_CHECKOUT} target="_blank" rel="noopener noreferrer sponsored" className="btn-gold text-lg">
      Get VIP Access — $857 →
    </a>
    <a href={GA_CHECKOUT} target="_blank" rel="noopener noreferrer sponsored" className="text-primary underline underline-offset-4">
      Prefer General Admission? $467 →
    </a>
    {EXTRA_TICKETS.map(([label, url]) => (
      <a key={url} href={url} target="_blank" rel="noopener noreferrer sponsored" className="text-primary underline underline-offset-4">
        {label} →
      </a>
    ))}
  </div>
);

const Section = ({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) => (
  <section className="mx-auto max-w-5xl px-6 py-20">
    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
    <h2 className="mt-3 font-display text-3xl md:text-5xl">{title}</h2>
    <div className="mt-10">{children}</div>
  </section>
);

const SPEAKERS: [string, string, string][] = [
  ["Stefan Ciancio", "Host / Keynote — Co-founder, WebinarKit", "Builds a high-converting AI webinar live on stage. $5M+ generated with webinars and AI funnels."],
  ["Zach Schleien", "Co-host — Founder, Press Pitch", "How founders land top-tier media and PR with AI — authority that makes every offer convert better."],
  ["Alicia Lyttle", "AI Strategist & TEDx Speaker", "Exactly where AI creates leverage in your business, and where it just wastes your time."],
  ["Travis Stephenson", "Marketing Systems Operator", "The ascension system behind $200K cash-collected webinar events, running on autopilot."],
  ["Kristine Mirelle", "Founder, Laugh My Ads Off", "AI-powered, pattern-breaking ads that get watched instead of skipped."],
  ["Austin Armstrong", "Keynote — CEO, Syllaby", "Massive organic traffic with AI content, turned into fast sales."],
  ["Kaci Brown", "Founder, VibecodHER", "Build and launch your own AI tool live in the room — plain English in, working software out."],
  ["Jonathan Montoya", "Founder, Freedom Breakthrough", "Affiliate and low-ticket funnel systems that scale without a big team."],
  ["Aleric Heck", "Founder, AdOutreach", "YouTube ads plus AI funnels: $200M+ generated, a client machine you can predict."],
];

const PILL =
  "rounded-full border border-primary px-4 py-2 text-center text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground";

function Footer() {
  const [cookiesOpen, setCookiesOpen] = useState(false);
  return (
    <footer className="border-t px-6 py-10 text-center text-xs text-muted-foreground">
      <div className="mb-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
        <button onClick={() => setCookiesOpen(true)} className="text-primary underline underline-offset-4">
          Cookie Settings
        </button>
        <a href="https://epicmarketingsummit.com/terms" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">
          Terms & Conditions
        </a>
        <a href="https://epicmarketingsummit.com/privacy" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">
          Privacy Policy
        </a>
      </div>
      {cookiesOpen && (
        <div className="mx-auto mb-6 max-w-md rounded-2xl border bg-card p-6 text-left text-sm">
          <h3 className="font-display text-lg text-foreground">Cookie Settings</h3>
          <p className="mt-2 text-muted-foreground">
            This page uses only essential cookies required for it to function. We do not set advertising or tracking cookies. Outbound links to the official event site and checkout may set their own cookies under their own policies.
          </p>
          <button onClick={() => setCookiesOpen(false)} className="btn-gold mt-4 !px-6 !py-2 text-sm">
            Got it
          </button>
        </div>
      )}
      This is an independent affiliate page. We may earn a commission if you purchase through our links, at no extra cost to you. Results vary and are not guaranteed.
    </footer>
  );
}

function Index() {
  return (
    <main className="font-sans">
      <header className="relative overflow-hidden">
        <img src={hero} alt="" width={1280} height={960} className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
        <div className="relative mx-auto max-w-4xl px-6 py-24 text-center md:py-36">
          <div className="mx-auto mb-8 flex flex-col items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary bg-primary/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.15em] text-primary">
              <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-primary" aria-hidden="true" />
              Promoção válida até 31/12 · Year-End Offer
            </div>
            <a href={VIP_CHECKOUT} target="_blank" rel="noopener noreferrer sponsored" className="text-primary underline underline-offset-4">
              Browse all the speakers' pages →
            </a>
          </div>
          <h1 className="font-display text-4xl leading-tight md:text-6xl">EPIC Marketing Summit 2027</h1>
          <p className="mt-4 text-lg font-semibold text-primary md:text-xl">January 19–20, 2027 · The LAB Miami, Wynwood</p>
          <p className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">Independent review &amp; recommendation</p>
          <p className="mx-auto mt-6 max-w-2xl text-2xl font-semibold leading-snug md:text-3xl">
            Finally scale your business at the #1 Marketing &amp; AI Event of 2027.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Two days in Miami. AI marketing, funnels with insane ROI, one-to-many selling, vibe coding your own AI app and 7-figure networking. Year one sold out.
          </p>
          <div className="mt-10"><CtaPair /></div>
          <p className="mt-4 text-sm text-muted-foreground">
            General Admission $467 · VIP $857 · 2 VIP $1,497 · Yacht $427 · 2 Yacht $647
          </p>
        </div>
      </header>

      <Section eyebrow="Sound familiar?" title="Running an online business in 2027 is harder than ever.">
        <div className="grid gap-4 md:grid-cols-2">
          {["Ad costs keep climbing and old tactics stop working", "Spending months (and thousands) on funnels that don't convert", "Leaving events with a notebook full of ideas but no system", "Watching AI-savvy competitors scale faster, cheaper and smarter"].map((t) => (
            <div key={t} className="rounded-2xl border bg-card p-6 text-muted-foreground">✕ &nbsp;{t}</div>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-lg">EPIC Marketing Summit is the event built to fix exactly that: live building sessions where you leave with finished assets, not theory — the system battle-tested across 20,000+ businesses.</p>
      </Section>

      <Section eyebrow="What you walk away with" title="Most events give you ideas. This one gives you assets.">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            ["Your AI-powered sales system, built", "Not sketched on a napkin. Built — the system running the selling for you."],
            ["Your funnel, mapped end to end", "Offer, front-end math, ascension path and follow-up: the whole machine on one page."],
            ["Your own AI app, vibe coded", "A real, working AI app built live in the room by describing it in plain English."],
            ["Proven traffic & conversion playbooks", "YouTube ads, AI content, PR and paid social from operators running them at scale."],
            ["One-to-many selling", "A system that sells around the clock, so you never grind 1:1 calls again."],
            ["A 90-day plan & lifelong connections", "Exactly what to do when you land home, plus partners who keep you accountable."],
          ].map(([h, p]) => (
            <div key={h} className="rounded-2xl border bg-card p-8">
              <div className="mb-4 h-1 w-10 rounded bg-primary" />
              <h3 className="font-display text-2xl">{h}</h3>
              <p className="mt-3 text-muted-foreground">{p}</p>
            </div>
          ))}
        </div>
        <div className="mt-10"><CtaPair /></div>
      </Section>

      <section className="mx-auto max-w-5xl px-6 py-20">
        <a href={OFFICIAL} target="_blank" rel="noopener noreferrer sponsored" className="inline-block text-sm font-semibold uppercase tracking-[0.2em] text-primary underline-offset-4 hover:underline">
          Meet the speakers
        </a>
        <h2 className="mt-3 font-display text-3xl md:text-5xl">Learn from the leading minds in AI, marketing, and scaling</h2>
        <p className="mt-6 max-w-3xl text-lg">
          These people aren't just theorists. They're professionals who actively generate results using the same systems they'll be sharing with you in Miami.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {SPEAKERS.map(([name, role, blurb]) => (
            <div key={name} className="rounded-2xl border bg-card p-6">
              <h3 className="font-display text-xl">{name}</h3>
              <p className="mt-1 text-sm font-semibold text-primary">{role}</p>
              <p className="mt-3 text-sm text-muted-foreground">{blurb}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">+ more surprise guests announced before the event.</p>
        <p className="mt-6">
          <a href={OFFICIAL} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">Browse all the speakers' pages →</a>
        </p>
      </section>

      <Section eyebrow="How it works" title="Four simple steps">
        <ol className="grid gap-6 md:grid-cols-4">
          <li className="flex h-full flex-col rounded-2xl border bg-card p-6">
            <span className="font-display text-4xl text-primary">01</span>
            <p className="mt-3">Click any button or step on this page to reach the official secure checkout</p>
            <div className="mt-auto flex flex-col gap-2 pt-4">
              <a href={GA_CHECKOUT} target="_blank" rel="noopener noreferrer sponsored" className={PILL}>
                General Admission — $467
              </a>
            </div>
          </li>
          <li className="flex h-full flex-col rounded-2xl border bg-card p-6">
            <span className="font-display text-4xl text-primary">02</span>
            <p className="mt-3">Choose your ticket:</p>
            <div className="mt-auto flex flex-col gap-2 pt-4">
              <a href={VIP_CHECKOUT} target="_blank" rel="noopener noreferrer sponsored" className={PILL}>
                VIP — $857
              </a>
              <a href={VIP_DUO_CHECKOUT} target="_blank" rel="noopener noreferrer sponsored" className={PILL}>
                2 VIP Tickets (Bring a Partner) — $1,497
              </a>
            </div>
          </li>
          <li className="flex h-full flex-col rounded-2xl border bg-card p-6">
            <span className="font-display text-4xl text-primary">03</span>
            <p className="mt-3">Get your ticket and mark January 19–20 in Miami on your calendar</p>
            <div className="mt-auto flex flex-col gap-2 pt-4">
              <a href={YACHT_CHECKOUT} target="_blank" rel="noopener noreferrer sponsored" className={PILL}>
                The Entrepreneur Yacht Ticket — $427
              </a>
            </div>
          </li>
          <li className="flex h-full flex-col rounded-2xl border bg-card p-6">
            <span className="font-display text-4xl text-primary">04</span>
            <p className="mt-3">Walk out with your sales system, funnel and AI app built</p>
            <div className="mt-auto flex flex-col gap-2 pt-4">
              <a href={YACHT_DUO_CHECKOUT} target="_blank" rel="noopener noreferrer sponsored" className={PILL}>
                2 Yacht Tickets (Bring a Partner) — $647
              </a>
            </div>
          </li>
        </ol>
      </Section>

      <Section eyebrow="Is it right for you?" title="Who this is for">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border bg-card p-8">
            <h3 className="font-display text-2xl text-primary">Built for…</h3>
            <ul className="mt-4 space-y-3">{["Coaches & consultants ready to escape 1:1 sales calls", "Course creators who want an evergreen funnel", "SaaS founders & agency owners who need consistent clients", "Creators ready to monetize the audience they already built"].map((t) => <li key={t}>✓ {t}</li>)}</ul>
          </div>
          <div className="rounded-2xl border bg-muted p-8">
            <h3 className="font-display text-2xl">Not for you if…</h3>
            <ul className="mt-4 space-y-3 text-muted-foreground">{["You're looking for overnight riches", "You won't take action on what you learn", "You want a done-for-you system"].map((t) => <li key={t}>✕ {t}</li>)}</ul>
          </div>
        </div>
      </Section>

      <Section eyebrow="Questions" title="Common concerns, answered">
        <div className="space-y-4">
          {[
            ["What exactly is EPIC Marketing Summit 2027?", "A two-day, in-person event on January 19–20, 2027 at The LAB Miami, 400 NW 26th St, Miami, FL 33127. It covers using AI to build and scale your business, AI marketing, vibe coding your own AI apps, one-to-many selling, webinar and low-ticket funnels, and founder-level networking."],
            ["How much do tickets cost?", "General Admission is $467, VIP is $857 and 2 VIP Tickets (Bring a Partner) are $1,497. The Entrepreneur Yacht Ticket is $427, or $647 for 2 Yacht Tickets (Bring a Partner). All are purchased through the official secure checkout pages linked from this page."],
            ["What does the VIP ticket include?", "Everything in General Admission plus two exclusive nights: the VIP speaker dinner on night one, and The Entrepreneur Yacht experience on night two — included FREE with VIP ($397 value) aboard the Opus, a 110-foot luxury yacht cruising Biscayne Bay."],
            ["Do I need technical skills for the vibe coding sessions?", "No. Vibe coding means building software by describing what you want in plain English while AI writes the code. Every experience level is welcome — bring a laptop and you'll leave with a working app."],
            ["Is checkout secure?", "Yes. Payment is handled on the official platform's secure checkout."],
            ["Will I get guaranteed results?", "No honest program can promise that. Results depend on your effort and consistency."],
          ].map(([q, a]) => (
            <details key={q} className="rounded-2xl border bg-card p-6">
              <summary className="cursor-pointer font-semibold">{q}</summary>
              <p className="mt-3 text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
        <div className="mt-10"><CtaPair /></div>
      </Section>

      <section className="relative overflow-hidden">
        <img src={yachtBg} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/65 to-black/85" />
        <div className="relative mx-auto max-w-3xl px-6 py-24 text-center text-white md:py-32">
          <h2 className="font-display text-4xl md:text-5xl">Year one sold out. Your seat is one click away.</h2>
          <p className="mt-4 text-lg text-white/80">Choose the option that fits you best.</p>
          <div className="mt-10"><CtaPair /></div>
          <p className="mt-8">
            <a href={VIP_CHECKOUT} target="_blank" rel="noopener noreferrer sponsored" className="text-primary underline underline-offset-4">
              Browse all the speakers' pages →
            </a>
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
