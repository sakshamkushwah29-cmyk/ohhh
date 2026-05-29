"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";

/* ─────────────────────────────────────────────────
   Reveal hook — lightweight IntersectionObserver
───────────────────────────────────────────────── */
function useReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVis(true); obs.unobserve(el); } },
      { threshold, rootMargin: "-40px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, vis };
}

/* ─────────────────────────────────────────────────
   Data
───────────────────────────────────────────────── */
const departments = [
  { icon: "💻", name: "Engineering", desc: "Code, deploy, iterate" },
  { icon: "📢", name: "Marketing", desc: "Content, SEO, ads" },
  { icon: "🤝", name: "Sales", desc: "Leads, outreach, CRM" },
  { icon: "⚙️", name: "Operations", desc: "Payments, workflows" },
  { icon: "🎨", name: "Design", desc: "UI, brand, visuals" },
  { icon: "💰", name: "Finance", desc: "Invoices, tracking" },
  { icon: "⚖️", name: "Legal", desc: "Docs, compliance" },
  { icon: "🛟", name: "Support", desc: "Tickets, help desk" },
];

const tickerItems = [
  "Built my MVP in 3 days",
  "Marketing runs itself now",
  "First 10 customers from cold outreach",
  "GST invoicing automated",
  "Deployed to Vercel in one chat",
  "Found product-market fit faster",
  "No-code startup, real revenue",
  "Went from idea to paying users",
];

/* ─────────────────────────────────────────────────
   PAGE
───────────────────────────────────────────────── */
export default function WaitlistPage() {
  return (
    <div className="min-h-screen bg-[#fafaf9] text-gray-900 selection:bg-teal-200/60" style={{ fontFamily: "'Outfit', system-ui, sans-serif" }}>
      <Navbar />
      <Hero />
      <ProductPreview />
      <TickerStrip />
      <WhySection />
      <SocialProof />
      <FinalCTA />
      <Footer />
    </div>
  );
}

/* ─── Navbar ─── */
function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200/60 bg-[#fafaf9]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          Super Cofounder
        </Link>
        <Link
          href="#waitlist"
          className="btn-press rounded-lg bg-gray-900 px-4 py-2 text-[13px] font-medium text-white transition-colors duration-150 hover:bg-gray-800"
        >
          Join the waitlist
        </Link>
      </div>
    </nav>
  );
}

/* ─── Hero ─── */
function Hero() {
  const [mounted, setMounted] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => setMounted(true), []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="waitlist" className="relative overflow-hidden px-6 pt-24 pb-20 sm:pt-32 sm:pb-28">
      {/* Ambient light */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-teal-400/[0.07] blur-[120px]" />

      <div className={`relative mx-auto max-w-2xl text-center transition-all duration-1000 ${mounted ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}`}
        style={{ transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}>

        {/* Status pill */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-teal-200/60 bg-white px-3.5 py-1.5 text-[12px] font-medium text-teal-700 shadow-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-500 opacity-40" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-500" />
          </span>
          Launching soon
        </div>

        <h1
          className="mb-5 text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.025em]"
          style={{ textWrap: "balance" }}
        >
          Your AI team that actually
          <br className="hidden sm:block" />
          runs the company
        </h1>

        <p className="mx-auto mb-10 max-w-md text-[15px] leading-relaxed text-gray-500" style={{ textWrap: "pretty" }}>
          Eight departments. Zero employees. Engineering, sales, marketing,
          design, finance, ops, legal, and support — all working around the clock
          while you make the decisions.
        </p>

        {/* Email form */}
        {!submitted ? (
          <form onSubmit={handleSubmit} className="mx-auto flex max-w-sm gap-2.5">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              required
              className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3 text-[14px] text-gray-900 shadow-sm outline-none transition-all duration-200 placeholder:text-gray-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100"
            />
            <button
              type="submit"
              className="btn-press shrink-0 rounded-lg bg-teal-600 px-5 py-3 text-[14px] font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-teal-700"
            >
              Get early access
            </button>
          </form>
        ) : (
          <div className="mx-auto max-w-sm rounded-xl border border-emerald-200 bg-emerald-50 px-6 py-4 text-[14px] text-emerald-800">
            <span className="mr-1.5 text-emerald-600">✓</span>
            You&apos;re on the list. We&apos;ll reach out soon.
          </div>
        )}

        <p className="mt-4 text-[12px] text-gray-400">
          Free during beta. No credit card required.
        </p>
      </div>
    </section>
  );
}

/* ─── Product Preview ─── */
function ProductPreview() {
  const { ref, vis } = useReveal();
  return (
    <section ref={ref} className="px-6 pb-20">
      <div className={`mx-auto max-w-5xl transition-all duration-700 ${vis ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
        style={{ transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}>

        {/* Browser mockup */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl shadow-gray-200/40">
          {/* Chrome bar */}
          <div className="flex items-center gap-2 border-b border-gray-100 bg-gray-50/80 px-4 py-2.5">
            <div className="flex gap-1.5">
              <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
              <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
              <span className="h-3 w-3 rounded-full bg-[#28C840]" />
            </div>
            <div className="ml-4 flex-1 rounded-md bg-gray-100 px-3 py-1 text-[11px] text-gray-400">
              app.supercofounder.com/dashboard
            </div>
          </div>

          {/* Content: two-panel mockup */}
          <div className="flex min-h-[380px]">
            {/* Left panel: Department hub */}
            <div className="flex-1 border-r border-gray-100 p-6">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-[13px] font-semibold text-gray-900">Departments</h3>
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-medium text-emerald-700">All active</span>
              </div>

              {/* Org chart — radial layout */}
              <div className="relative mx-auto h-[280px] w-full max-w-md">
                {/* Center node */}
                <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl border-2 border-teal-200 bg-teal-50 shadow-sm">
                    <span className="text-xl">🌻</span>
                  </div>
                </div>
                {/* Department nodes orbiting */}
                {departments.map((dept, i) => {
                  const angle = (i / departments.length) * 2 * Math.PI - Math.PI / 2;
                  const rx = 42;
                  const ry = 38;
                  const cx = 50 + rx * Math.cos(angle);
                  const cy = 50 + ry * Math.sin(angle);
                  return (
                    <div key={dept.name}>
                      {/* Line from center to node */}
                      <svg className="absolute inset-0 h-full w-full" style={{ zIndex: 0 }}>
                        <line
                          x1="50%" y1="50%"
                          x2={`${cx}%`} y2={`${cy}%`}
                          stroke="#e5e7eb" strokeWidth="1"
                        />
                      </svg>
                      {/* Node */}
                      <div
                        className={`absolute z-10 flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-[11px] font-medium text-gray-700 shadow-sm transition-all duration-500 ${vis ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}
                        style={{
                          left: `${cx}%`, top: `${cy}%`,
                          transform: `translate(-50%, -50%) ${vis ? "scale(1)" : "scale(0.75)"}`,
                          transitionDelay: `${i * 60}ms`,
                          transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
                        }}
                      >
                        <span className="text-sm">{dept.icon}</span>
                        {dept.name}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right panel: Chat preview */}
            <div className="hidden w-[320px] shrink-0 flex-col lg:flex">
              {/* Tabs */}
              <div className="flex border-b border-gray-100">
                {["Home", "Company", "Agent", "Tasks"].map((tab, i) => (
                  <button key={tab} className={`flex-1 py-2.5 text-[11px] font-medium ${i === 0 ? "border-b-2 border-gray-900 text-gray-900" : "text-gray-400"}`}>
                    {tab}
                  </button>
                ))}
              </div>

              {/* Chat messages */}
              <div className="flex-1 space-y-4 p-4">
                <div className="rounded-xl bg-gray-100 px-3.5 py-2.5 text-[12px] leading-relaxed text-gray-700">
                  Let&apos;s reach out to potential customers to validate our idea further.
                </div>
                <div className="text-[12px] leading-relaxed text-gray-600">
                  <span className="mr-1 text-gray-400">⚡</span>
                  I&apos;m building a targeted list based on your ICP. Once we have the right people,{" "}
                  <strong className="text-gray-900">I&apos;ll bring you the emails to approve before anything sends.</strong>
                </div>

                {/* Agent rows */}
                <div className="space-y-2 pt-1">
                  <div className="flex items-center gap-2 text-[11px]">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-40" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-500" />
                    </span>
                    <span className="font-medium text-gray-700">Growth Agent</span>
                    <span className="truncate text-gray-400">Building prospect list...</span>
                    <span className="ml-auto rounded-full bg-teal-100 px-1.5 py-0.5 text-[9px] font-semibold text-teal-700">Running</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px]">
                    <span className="h-2 w-2 rounded-full bg-gray-300" />
                    <span className="font-medium text-gray-700">Sales Agent</span>
                    <span className="truncate text-gray-400">Writing outreach...</span>
                    <span className="ml-auto rounded-full bg-gray-100 px-1.5 py-0.5 text-[9px] font-medium text-gray-500">Queued</span>
                  </div>
                </div>
              </div>

              {/* Input */}
              <div className="border-t border-gray-100 px-4 py-3">
                <div className="flex items-center rounded-lg bg-gray-50 px-3 py-2">
                  <span className="flex-1 text-[11px] text-gray-400">Ask Super Cofounder to spin up tasks...</span>
                  <span className="flex h-5 w-5 items-center justify-center rounded bg-gray-900 text-[9px] text-white">↑</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Ticker Strip ─── */
function TickerStrip() {
  return (
    <div className="overflow-hidden border-y border-gray-200/60 bg-white py-3.5">
      <div className="flex animate-ticker whitespace-nowrap">
        {[...tickerItems, ...tickerItems].map((item, i) => (
          <span key={i} className="mx-6 text-[13px] font-medium text-gray-400">
            &quot;{item}&quot;
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─── Why Section ─── */
function WhySection() {
  const { ref, vis } = useReveal();
  const reasons = [
    {
      title: "Agentic departments",
      desc: "Structured like a real company. Each department has context, memory, and a manager agent that coordinates sub-tasks.",
    },
    {
      title: "Human in the loop",
      desc: "You approve what matters. Agents work autonomously on safe tasks and pause for your sign-off on anything risky.",
    },
    {
      title: "Fully extensible",
      desc: "Connect MCP servers, custom APIs, your own codebase, or third-party tools. The platform bends to your stack.",
    },
  ];

  return (
    <section ref={ref} className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className={`mb-14 max-w-lg transition-all duration-700 ${vis ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
          style={{ transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}>
          <h2 className="mb-3 text-[clamp(1.5rem,3vw,2rem)] font-semibold leading-tight tracking-[-0.02em]">
            Not another chatbot.
            <br />A company that runs.
          </h2>
          <p className="text-[14px] leading-relaxed text-gray-500">
            Super Cofounder doesn&apos;t just answer questions. It ships code, sends emails, files taxes, and handles support tickets.
          </p>
        </div>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-gray-200 bg-gray-200 sm:grid-cols-3">
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className={`bg-white p-7 transition-all duration-700 ${vis ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
              style={{ transitionDelay: `${i * 100}ms`, transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
            >
              <h3 className="mb-2 text-[14px] font-semibold text-gray-900">{r.title}</h3>
              <p className="text-[13px] leading-relaxed text-gray-500">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Social Proof / Numbers ─── */
function SocialProof() {
  const { ref, vis } = useReveal();
  return (
    <section ref={ref} className="border-y border-gray-200/60 bg-white px-6 py-16">
      <div className="mx-auto grid max-w-4xl gap-8 text-center sm:grid-cols-4">
        {[
          { num: "2,400+", label: "Waitlist signups" },
          { num: "8", label: "AI departments" },
          { num: "6", label: "AI models supported" },
          { num: "24/7", label: "Agents never sleep" },
        ].map((stat, i) => (
          <div
            key={stat.label}
            className={`transition-all duration-700 ${vis ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
            style={{ transitionDelay: `${i * 80}ms`, transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
          >
            <div className="mb-1 text-2xl font-semibold tracking-tight text-gray-900">{stat.num}</div>
            <div className="text-[12px] text-gray-400">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── Final CTA ─── */
function FinalCTA() {
  const { ref, vis } = useReveal();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section ref={ref} className="px-6 py-24">
      <div className={`mx-auto max-w-lg text-center transition-all duration-700 ${vis ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
        style={{ transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}>
        <h2 className="mb-3 text-[clamp(1.5rem,3vw,2rem)] font-semibold leading-tight tracking-[-0.02em]">
          Be the first to run your
          <br />company with AI
        </h2>
        <p className="mb-8 text-[14px] text-gray-500">
          Join founders building the future of work. Early access is free.
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="mx-auto flex max-w-sm gap-2.5">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              required
              className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3 text-[14px] text-gray-900 shadow-sm outline-none transition-all duration-200 placeholder:text-gray-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100"
            />
            <button
              type="submit"
              className="btn-press shrink-0 rounded-lg bg-gray-900 px-5 py-3 text-[14px] font-semibold text-white transition-colors duration-150 hover:bg-gray-800"
            >
              Join waitlist
            </button>
          </form>
        ) : (
          <div className="mx-auto max-w-sm rounded-xl border border-emerald-200 bg-emerald-50 px-6 py-4 text-[14px] text-emerald-800">
            <span className="mr-1.5 text-emerald-600">✓</span>
            You&apos;re in. We&apos;ll email you when it&apos;s your turn.
          </div>
        )}
      </div>
    </section>
  );
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="border-t border-gray-200/60 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <span className="text-[14px] font-semibold tracking-tight">
          Super Cofounder
        </span>
        <div className="flex gap-6 text-[12px] text-gray-400">
          <Link href="#" className="transition-colors hover:text-gray-600">About</Link>
          <Link href="#" className="transition-colors hover:text-gray-600">Twitter</Link>
          <Link href="#" className="transition-colors hover:text-gray-600">Blog</Link>
          <Link href="#" className="transition-colors hover:text-gray-600">Contact</Link>
        </div>
        <p className="text-[11px] text-gray-300">© 2026 Super Cofounder</p>
      </div>
    </footer>
  );
}
