import { Reveal } from './Reveal'

const navLinks = [
  { href: '#problem', label: 'Problem' },
  { href: '#features', label: 'Technology' },
  { href: '#architecture', label: 'Architecture' },
  { href: '#team', label: 'Team' },
  { href: '#budget', label: 'Budget' },
]

const team = [
  {
    name: 'Amirreza Alasti',
    role: 'AI Developer',
    initials: 'AA',
    image: '/Alasti.jpeg',
    linkedin: 'https://www.linkedin.com/in/amirreza-alasti-61450b1aa/',
  },
  {
    name: 'Efe Erdal',
    role: 'AI Developer',
    initials: 'EE',
    image: '/Efe.jpeg',
    linkedin: 'https://www.linkedin.com/in/efe-erdal-30b51224b/',
  },
  {
    name: 'Niloufar Ghandeharioun',
    role: 'AI Interaction Designer',
    initials: 'NG',
    image: '/Niloufar.jpeg',
    linkedin: 'https://www.linkedin.com/in/niloufar-ghandeharioun-b8ab4a2a2/',
  },
  {
    name: 'Jannur Bakhyt',
    role: 'Domain Expert',
    initials: 'JB',
    image: '/Jannur.jpg',
    linkedin: 'https://www.linkedin.com/in/jannur-b-7325371a1/',
  },
] as const

const budgetRows = [
  { label: 'Cloud infrastructure', amount: 1000, note: 'Compute, storage, and orchestration' },
  { label: 'APIs & data providers', amount: 800, note: 'Market, news, and enrichment feeds' },
  { label: 'Local sandbox', amount: 600, note: 'Dedicated dev and simulation hardware' },
  { label: 'Software tools', amount: 200, note: 'Design, monitoring, and collaboration' },
  { label: 'Legal & website', amount: 200, note: 'Compliance review and public presence' },
]

const budgetTotal = budgetRows.reduce((s, r) => s + r.amount, 0)

const architectureSteps = [
  {
    step: '01',
    title: 'Ingest',
    insight:
      'Raw global feeds become structured, comparable signals—so later stages reason over facts, not noise.',
    text: 'Market & news analysis: normalize feeds, score sentiment, and tag entities across asset classes.',
  },
  {
    step: '02',
    title: 'Fuse',
    insight:
      'Today’s tape is read next to macro events and historical analogs—so every signal is grounded in context.',
    text: 'Cross-reference tape, macro events, and historical analogs via RAG-backed memory.',
  },
  {
    step: '03',
    title: 'Agents',
    insight:
      'Specialist agents collaborate and challenge each other—complex cases get a structured brief, not a single guess.',
    text: 'Multi-agent OS routes tasks—specialists debate edge cases and produce a consensus brief.',
  },
  {
    step: '04',
    title: 'Human',
    insight:
      'Models propose; you decide—review the story, the risk, and confidence before anything is committed.',
    text: 'Human-in-the-loop: review narrative, risk, and model confidence before commitment.',
  },
  {
    step: '05',
    title: 'Trade params',
    insight:
      'The pipeline ends in concrete numbers—entry, exits, and stop—bounded by the strategy rules you defined.',
    text: 'Output entry price, exit targets, and stop loss aligned to your strategy constraints.',
  },
] as const

function AgentIcon() {
  return (
    <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 2L4 6v6c0 5 3.5 9.5 8 11 4.5-1.5 8-6 8-11V6l-8-4z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="9" r="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 15h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function BrainIcon() {
  return (
    <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 4a4 4 0 00-4 4v1a3 3 0 00-3 3v2a3 3 0 003 3h8a3 3 0 003-3v-2a3 3 0 00-3-3V8a4 4 0 00-4-4z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M8 14v2M12 14v2M16 14v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function MemoryIcon() {
  return (
    <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 9h8M8 12h5M8 15h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function PulseIcon() {
  return (
    <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 12h3l2-6 4 12 2-6h5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ChartIcon() {
  return (
    <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4 18V6M8 18v-4M12 18V8M16 18v-6M20 18v-9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function SandboxIcon() {
  return (
    <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 9h4M7 13h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

const features = [
  {
    title: 'Multi-Agent OS (OpenFang / Crawdbot)',
    body: 'Specialized AI agents collaborate on complex logic, routing tasks to the right expertise without bottlenecks.',
    icon: AgentIcon,
  },
  {
    title: 'Dynamic LLM Integration',
    body: 'Model-agnostic architecture swaps engines for the best balance of latency, cost, and accuracy per workflow.',
    icon: BrainIcon,
  },
  {
    title: 'Advanced RAG Memory',
    body: 'Immediate recall across vast historical market contexts so decisions stay grounded in precedent, not noise.',
    icon: MemoryIcon,
  },
  {
    title: 'Real-Time Ingestion',
    body: 'Live global news and financial data feeds keep sentiment, headlines, and tape aligned in one timeline.',
    icon: PulseIcon,
  },
  {
    title: 'Predictive Deep Learning',
    body: 'Transformer and RNN architectures map volatility regimes and structure risk before execution.',
    icon: ChartIcon,
  },
  {
    title: 'Integrated Sandbox',
    body: 'Direct TradingView connection for risk-free backtesting and strategy validation before capital is deployed.',
    icon: SandboxIcon,
  },
]

function ArrowRight() {
  return (
    <svg className="h-5 w-5 shrink-0 text-cyan-400/60" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

export default function App() {
  return (
    <div className="relative min-h-svh overflow-x-hidden bg-surface-0">
      <div
        className="animate-grid-drift pointer-events-none fixed inset-0 -z-10 opacity-[0.45]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(34, 211, 238, 0.06) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(34, 211, 238, 0.06) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
        }}
      />
      <div className="animate-glow-breathe pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(34,211,238,0.18),transparent)]" />
      <div className="pointer-events-none fixed -left-32 top-1/4 -z-10 h-[min(520px,50vh)] w-[min(520px,50vh)] rounded-full bg-cyan-500/15 blur-[100px] animate-float-orb-a" />
      <div className="pointer-events-none fixed -right-24 bottom-1/4 -z-10 h-[min(420px,45vh)] w-[min(420px,45vh)] rounded-full bg-violet-600/20 blur-[90px] animate-float-orb-b" />

      <header className="animate-header-in sticky top-0 z-50 border-b border-white/5 bg-surface-0/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between md:gap-6">
          <div className="flex items-center justify-between gap-4 md:contents">
            <a href="#" className="group flex items-center gap-3 md:order-1">
              <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-surface-0 ring-1 ring-cyan-400/40">
                <img
                  src="/logo 1.png"
                  alt="SynTrade AI logo"
                  className="h-11 w-11 object-contain transition duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              </span>
              <span className="text-sm font-semibold tracking-tight text-white sm:text-base">
                SynTrade <span className="text-cyan-400/90">AI</span>
              </span>
            </a>
            <a
              href="#architecture"
              className="shrink-0 rounded-full bg-cyan-500/15 px-4 py-2 text-sm font-medium text-cyan-200 ring-1 ring-cyan-400/40 transition hover:bg-cyan-500/25 md:order-3"
            >
              How it works
            </a>
          </div>
          <nav
            className="-mx-1 flex items-center gap-5 overflow-x-auto px-1 pb-0.5 md:order-2 md:mx-0 md:flex-1 md:justify-center md:gap-8 md:px-0"
            aria-label="Primary"
          >
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="shrink-0 text-sm text-slate-400 transition-colors duration-300 hover:text-cyan-300"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative px-4 pb-24 pt-16 sm:px-6 sm:pt-24 md:pb-32">
          <div className="hero-stagger mx-auto max-w-4xl text-center">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/5 px-3 py-1 font-mono text-xs text-cyan-300/90">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
              Commodities · Crypto · S&amp;P 500
            </p>
            <h1 className="bg-gradient-to-b from-white via-white to-slate-500 bg-clip-text text-4xl font-semibold leading-tight tracking-tight text-transparent sm:text-5xl md:text-6xl md:leading-[1.1]">
              SynTrade AI: Intelligent Trading Agent System
            </h1>
            <div className="hero-sheen mx-auto mt-5 h-px w-[min(280px,72%)] rounded-full opacity-80" aria-hidden />
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400 sm:text-xl">
              AI-Powered News &amp; Market Analysis with Human-in-the-Loop Decision Making
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#features"
                className="animate-btn-glow inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-surface-0 shadow-lg shadow-cyan-500/25 transition duration-300 hover:scale-[1.03] hover:bg-cyan-400 active:scale-[0.98]"
              >
                Explore technology
              </a>
              <a
                href="#problem"
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-slate-200 transition duration-300 hover:border-cyan-500/30 hover:bg-white/[0.07] hover:scale-[1.02] active:scale-[0.98]"
              >
                Why SynTrade
              </a>
            </div>
          </div>
        </section>

        {/* Problem */}
        <section id="problem" className="scroll-mt-24 border-t border-white/5 bg-surface-1/50 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2 className="font-mono text-xs font-medium uppercase tracking-widest text-cyan-400/80">
                Problem statement
              </h2>
              <p className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                One stack for signal, structure, and your rules
              </p>
              <p className="mt-4 text-slate-400">
                Successful trading blends three lenses. SynTrade AI unifies them so humans approve trades with full
                context—not fragmented dashboards.
              </p>
            </Reveal>
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {[
                {
                  title: 'Market data',
                  subtitle: 'Sentiment & news',
                  desc: 'Global headlines, macro prints, and sentiment scores fused into a single narrative layer for each asset class.',
                },
                {
                  title: 'Chart analysis',
                  subtitle: 'Patterns & indicators',
                  desc: 'Technical structure, regime detection, and indicator confluence to time entries when probability aligns.',
                },
                {
                  title: 'User strategy',
                  subtitle: 'Defined parameters',
                  desc: 'Your risk budget, horizons, and constraints drive the final parameters—never a black box.',
                },
              ].map((card, i) => (
                <Reveal key={card.title} delay={i * 85} className="h-full">
                  <article className="group relative h-full overflow-hidden rounded-2xl border border-white/8 bg-surface-2/80 p-6 shadow-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-500/25">
                    <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-cyan-500/10 blur-2xl transition duration-500 group-hover:scale-110 group-hover:bg-cyan-500/20" />
                    <p className="font-mono text-xs text-violet-300/90">{card.subtitle}</p>
                    <h3 className="mt-2 text-xl font-semibold text-white">{card.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">{card.desc}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="scroll-mt-24 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="font-mono text-xs font-medium uppercase tracking-widest text-cyan-400/80">
                  Core technologies
                </h2>
                <p className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Built for institutional-grade workflows
                </p>
              </div>
              <p className="max-w-md text-sm text-slate-400">
                From orchestration to execution sandbox—every layer is designed to be observable, swappable, and
                accountable.
              </p>
            </Reveal>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f, i) => (
                <Reveal key={f.title} delay={i * 70} className="h-full">
                  <article className="group flex h-full flex-col rounded-2xl border border-white/8 bg-gradient-to-b from-surface-2/90 to-surface-0/90 p-6 ring-1 ring-white/5 transition duration-300 hover:-translate-y-1 hover:ring-cyan-500/30">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-300 transition duration-300 group-hover:scale-110 group-hover:bg-cyan-500/15">
                      <f.icon />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-white">{f.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{f.body}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Architecture */}
        <section id="architecture" className="scroll-mt-24 border-t border-white/5 bg-surface-1/40 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2 className="font-mono text-xs font-medium uppercase tracking-widest text-cyan-400/80">
                How it works
              </h2>
              <p className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                System architecture
              </p>
              <p className="mt-4 text-slate-400">
                Raw streams become structured intelligence; multi-agent reasoning proposes parameters; humans lock in
                entry, exit, and stop loss before any order hits the wire.
              </p>
            </Reveal>

            <div className="mt-14">
              <ol className="hidden gap-2 lg:grid lg:grid-cols-5 lg:items-stretch">
                {architectureSteps.map((item, i) => (
                  <li key={item.step} className="relative flex min-h-[220px] flex-col">
                    {i < 4 && (
                      <div className="animate-flow-hint absolute left-[calc(50%+2.5rem)] top-10 hidden h-px w-[calc(100%-1rem)] bg-gradient-to-r from-cyan-500/50 to-transparent lg:block" />
                    )}
                    <Reveal delay={i * 90} className="flex flex-1 flex-col">
                      <div className="flex flex-1 flex-col rounded-2xl border border-white/8 bg-surface-2/60 p-5 transition duration-300 hover:border-cyan-500/20">
                        <span className="font-mono text-xs text-cyan-400/70">{item.step}</span>
                        <span className="mt-2 text-lg font-semibold text-white">{item.title}</span>
                        <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.text}</p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>

              <ol className="flex flex-col gap-4 lg:hidden">
                {architectureSteps.map((item, i, arr) => (
                  <li key={item.step} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cyan-500/30 bg-cyan-500/10 font-mono text-xs text-cyan-300 transition hover:scale-105">
                        {item.step}
                      </div>
                      {i < arr.length - 1 && <div className="mt-1 w-px flex-1 bg-gradient-to-b from-cyan-500/40 to-transparent" />}
                    </div>
                    <Reveal delay={i * 75} className="min-w-0 flex-1">
                      <div className="rounded-2xl border border-white/8 bg-surface-2/60 p-5 pb-6 transition duration-300 hover:border-cyan-500/20">
                        <span className="text-lg font-semibold text-white">{item.title}</span>
                        <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.text}</p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>

              <Reveal delay={120} className="mt-10">
                <div className="group flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-dashed border-cyan-500/25 bg-cyan-500/5 px-4 py-6 text-center transition duration-300 hover:border-cyan-500/40 sm:gap-3">
                  <span className="text-sm font-medium text-slate-300">Pipeline output</span>
                  <span className="inline-flex transition-transform duration-500 group-hover:translate-x-1">
                    <ArrowRight />
                  </span>
                  <span className="rounded-lg bg-white/5 px-3 py-1.5 font-mono text-sm text-cyan-200 ring-1 ring-white/10 transition hover:bg-white/10">
                    Entry / Exit
                  </span>
                  <span className="text-slate-500">+</span>
                  <span className="rounded-lg bg-white/5 px-3 py-1.5 font-mono text-sm text-cyan-200 ring-1 ring-white/10 transition hover:bg-white/10">
                    Stop loss
                  </span>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Team */}
        <section id="team" className="scroll-mt-24 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2 className="font-mono text-xs font-medium uppercase tracking-widest text-cyan-400/80">Team</h2>
              <p className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                People behind SynTrade AI
              </p>
            </Reveal>
            <ul className="mt-12 grid list-none gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((m, i) => (
                <Reveal key={m.name} as="li" delay={i * 80} className="h-full">
                  <div className="flex h-full flex-col items-center rounded-2xl border border-white/8 bg-surface-2/50 p-8 text-center transition duration-300 hover:-translate-y-1 hover:border-violet-500/30">
                    <div className="relative h-16 w-16 overflow-hidden rounded-2xl ring-1 ring-white/10 transition duration-300 hover:ring-cyan-400/40">
                      <img
                        src={m.image}
                        alt={m.name}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-violet-600/15" />
                    </div>
                    <p className="mt-5 text-lg font-semibold text-white">{m.name}</p>
                    <p className="mt-1 text-sm text-cyan-400/80">{m.role}</p>
                    <a
                      href={m.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 transition duration-300 hover:border-cyan-500/35 hover:bg-cyan-500/10 hover:text-cyan-200"
                      aria-label={`${m.name} on LinkedIn`}
                    >
                      <LinkedInIcon className="h-4 w-4 shrink-0 text-cyan-400/90" />
                      LinkedIn
                    </a>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* Budget */}
        <section id="budget" className="scroll-mt-24 border-t border-white/5 bg-surface-1/50 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <Reveal className="text-center">
              <h2 className="font-mono text-xs font-medium uppercase tracking-widest text-cyan-400/80">
                Budget transparency
              </h2>
              <p className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Planned allocation (EUR)
              </p>
              <p className="mt-3 text-sm text-slate-400">
                A clear breakdown of where resources go—infra first, then data, then environment and compliance.
              </p>
            </Reveal>
            <Reveal delay={80} className="mt-10">
              <div className="overflow-hidden rounded-2xl border border-white/8 bg-surface-2/40 transition duration-500 hover:border-cyan-500/15">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.03]">
                    <th className="px-5 py-4 font-medium text-slate-300">Category</th>
                    <th className="hidden px-5 py-4 font-medium text-slate-400 sm:table-cell">Details</th>
                    <th className="px-5 py-4 text-right font-medium text-slate-300">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {budgetRows.map((row) => (
                    <tr key={row.label} className="border-b border-white/5 last:border-0">
                      <td className="px-5 py-4">
                        <span className="font-medium text-white">{row.label}</span>
                        <p className="mt-1 text-xs text-slate-500 sm:hidden">{row.note}</p>
                      </td>
                      <td className="hidden px-5 py-4 text-slate-500 sm:table-cell">{row.note}</td>
                      <td className="whitespace-nowrap px-5 py-4 text-right font-mono text-cyan-200">
                        €{row.amount.toLocaleString('de-DE')}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="bg-cyan-500/10">
                    <td className="px-5 py-4 font-semibold text-white" colSpan={2}>
                      Total
                    </td>
                    <td className="px-5 py-4 text-right font-mono text-lg font-semibold text-cyan-300">
                      €{budgetTotal.toLocaleString('de-DE')}
                    </td>
                  </tr>
                </tfoot>
              </table>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 px-4 py-10 sm:px-6">
        <Reveal>
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-center text-sm text-slate-500 sm:text-left">
            © {new Date().getFullYear()} SynTrade AI. Intelligent Trading Agent System.
          </p>
          <p className="font-mono text-xs text-slate-600">Human-in-the-loop · Model-agnostic · Observable by design</p>
        </div>
        </Reveal>
      </footer>
    </div>
  )
}
