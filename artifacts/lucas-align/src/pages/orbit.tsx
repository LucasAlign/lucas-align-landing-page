import { useEffect } from "react";
import { ArrowRight, CheckCircle2, KeyRound, RefreshCw, ShieldCheck } from "lucide-react";

const appBasePath = import.meta.env.BASE_URL.endsWith("/")
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;
const orbitUrl = "https://orbit.lucasalign.com";
const title = "Orbit | API Key Rotation | Lucas Align";
const description =
  "Orbit is a focused API key rotation tool by Lucas Align. Explore the planned rotation workflow and preview pricing.";

const plans = [
  { name: "Starter", price: "$29", keys: "Up to 15 credentials" },
  { name: "Team", price: "$79", keys: "Up to 50 credentials" },
  { name: "Business", price: "$199", keys: "Up to 150 credentials" },
  { name: "Enterprise", price: "Custom", keys: "More than 150 credentials" },
];

const steps = [
  { icon: KeyRound, title: "Create", text: "Prepare a replacement credential for the connected provider." },
  { icon: CheckCircle2, title: "Validate", text: "Check the replacement before switching applications over." },
  { icon: RefreshCw, title: "Rotate", text: "Promote the new credential and retire the old one after a grace period." },
];

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17385f] focus-visible:ring-offset-4";
const primary = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#17385f] px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-[#102a48] ${focus}`;

export default function Orbit() {
  useEffect(() => {
    const previousTitle = document.title;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = meta?.getAttribute("content");
    document.title = title;
    meta?.setAttribute("content", description);
    return () => {
      document.title = previousTitle;
      if (previousDescription != null) meta?.setAttribute("content", previousDescription);
      else meta?.removeAttribute("content");
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#f7f5f0] font-sans text-[#16243a] selection:bg-[#dbe8f0]">
      <a href="#orbit-main" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-60 focus:bg-white focus:p-4">Skip to content</a>
      <header className="border-b border-[#d8d1c4] bg-[#f7f5f0]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-6">
          <a href={appBasePath} className={`flex items-center gap-3 rounded ${focus}`} aria-label="Lucas Align home">
            <img src={`${appBasePath}LucasAlign-logo.svg`} alt="" className="h-12 w-12 object-contain" />
            <span className="text-sm font-extrabold uppercase tracking-[0.16em] text-[#17385f]">Lucas Align</span>
          </a>
          <nav aria-label="Orbit" className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-semibold text-[#4f6074]">
            <a href={`${appBasePath}#products`} className={`rounded hover:text-[#9b5c37] ${focus}`}>All products</a>
            <a href="#pricing" className={`rounded hover:text-[#9b5c37] ${focus}`}>Pricing</a>
            <a href={orbitUrl} className={`rounded-full bg-[#17385f] px-5 py-2.5 text-white hover:bg-[#102a48] ${focus}`}>Visit Orbit</a>
          </nav>
        </div>
      </header>
      <main id="orbit-main">
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-6 md:py-24 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <RefreshCw aria-hidden="true" className="h-8 w-8 text-[#17385f]" />
              <span className="text-2xl font-bold tracking-tight">Orbit</span>
              <span className="rounded-full border border-[#d8d1c4] bg-white px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#8a5534]">Preview</span>
            </div>
            <h1 className="max-w-2xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">API key rotation, made simple.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#516174]">One focused tool for replacing API credentials, validating new keys and keeping track of rotations.</p>
            <p className="mt-3 text-base leading-relaxed text-[#516174]">Built for developers and small teams that want a repeatable process, not another platform to manage.</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href={orbitUrl} className={primary}>Visit Orbit <ArrowRight aria-hidden="true" className="h-4 w-4" /></a>
              <a href="#pricing" className={`rounded px-2 py-3 font-semibold text-[#17385f] underline underline-offset-4 ${focus}`}>View pricing</a>
            </div>
            <p className="mt-4 text-sm text-[#516174]">Preview release. Supported providers and production readiness are still being validated.</p>
          </div>
          <aside className="rounded-3xl border border-[#d8d1c4] bg-white p-6 shadow-sm sm:p-8" aria-labelledby="workflow-heading">
            <div className="mb-6 border-b border-[#e3e7eb] pb-4">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#9b5c37]">Planned workflow</p>
              <h2 id="workflow-heading" className="mt-2 text-2xl font-bold">A controlled handover.</h2>
            </div>
            <ol className="space-y-6">
              {steps.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e7eef4] text-[#17385f]">
                    <step.icon aria-hidden="true" className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold">{i + 1}. {step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#516174]">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-7 flex items-start gap-3 border-t border-[#e3e7eb] pt-5 text-sm text-[#516174]">
              <ShieldCheck aria-hidden="true" className="h-5 w-5 shrink-0 text-[#17385f]" />
              <p>Rotation history and outcome tracking are part of the planned workflow.</p>
            </div>
          </aside>
        </section>
        <section id="pricing" className="border-y border-[#d8d1c4] bg-white py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#9b5c37]">Proposed launch pricing</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">Pay for what you manage.</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-[#516174]">A 14-day free trial includes up to 15 managed credentials. After the trial, choose a paid plan. No permanent free tier.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {plans.map((plan) => (
                <article key={plan.name} className="flex flex-col rounded-2xl border border-[#dce1e6] bg-[#f8faf9] p-6">
                  <h3 className="text-lg font-bold">{plan.name}</h3>
                  <p className="mt-4 flex flex-wrap items-baseline gap-1">
                    <span className="text-4xl font-bold tracking-tight">{plan.price}</span>
                    {plan.price !== "Custom" && <span className="text-sm text-[#516174]">/ month</span>}
                  </p>
                  <p className="mt-3 text-sm font-medium text-[#516174]">{plan.keys}</p>
                </article>
              ))}
            </div>
            <p className="mt-5 text-sm leading-relaxed text-[#516174]">Customer-owned vault and API provider charges are separate. Prices are proposed and subject to confirmation before launch.</p>
            <a href={orbitUrl} className={`mt-7 ${primary}`}>Visit Orbit <ArrowRight aria-hidden="true" className="h-4 w-4" /></a>
          </div>
        </section>
      </main>
      <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-[#516174] sm:px-6">
        <span>Orbit by Lucas Align</span>
        <a href={`${appBasePath}#products`} className={`rounded font-semibold text-[#17385f] hover:underline ${focus}`}>Back to all products</a>
      </footer>
    </div>
  );
}
