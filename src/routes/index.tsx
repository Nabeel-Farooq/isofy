import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Index,
});

const NAV = [
  { label: "Platform", href: "#platform" },
  { label: "Enterprise", href: "#enterprise" },
  { label: "Global", href: "#global" },
  { label: "Customers", href: "#customers" },
  { label: "Company", href: "#company" },
];

const LOGOS = [
  "Meridian Workspaces", "Atlas Coworking", "Northline Studios",
  "Kestrel Group", "Union & Field", "Portside Offices",
  "Halcyon Places", "Foundry District", "Verge Collective",
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <TrustBar />
      <Positioning />
      <Platform />
      <ProductSurface />
      <Enterprise />
      <Global />
      <CaseStudy />
      <Evolution />
      <CTA />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-background/80 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between">
        <a href="/" className="flex items-center gap-2.5">
          <LogoMark />
          <span className="font-display text-xl tracking-tight">isofy</span>
        </a>
        <nav className="hidden items-center gap-9 md:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="text-sm text-muted-foreground transition hover:text-foreground">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href="https://isofy.io/login/" className="hidden text-sm text-muted-foreground transition hover:text-foreground md:inline">Sign in</a>
          <a href="#demo" className="group inline-flex items-center gap-2 rounded-full bg-ivory px-4 py-2 text-sm font-medium text-ink transition hover:bg-signal">
            Book a briefing
            <ArrowRight />
          </a>
        </div>
      </div>
    </header>
  );
}

function LogoMark() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden>
      <rect x="0.5" y="0.5" width="25" height="25" rx="6" stroke="currentColor" strokeOpacity="0.3" />
      <circle cx="13" cy="13" r="4" fill="var(--signal)" />
      <circle cx="13" cy="13" r="8" stroke="var(--signal)" strokeOpacity="0.4" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="transition group-hover:translate-x-0.5">
      <path d="M1 7h11m0 0L7 2m5 5l-5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/8">
      <div className="absolute inset-0 grid-lines opacity-60" aria-hidden />
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] h-[720px] w-[720px] rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(closest-side, var(--signal), transparent 70%)" }}
        aria-hidden
      />
      <div className="container-page relative grid gap-16 py-24 md:py-32 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <div className="eyebrow flex items-center gap-2 fade-up">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-signal pulse-dot" />
            Network infrastructure for portfolio operators
          </div>
          <h1 className="mt-6 font-display text-[3rem] leading-[1.02] tracking-tight md:text-[4.75rem] fade-up">
            One control plane for <em className="text-signal">every location</em>,
            every network, every tenant.
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground fade-up">
            Isofy is the enterprise network management platform behind the world's largest
            flexible workspace operators. Standardize infrastructure, enforce security, and
            operate hundreds of sites from a single system of record.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4 fade-up">
            <a href="#demo" className="group inline-flex items-center gap-2 rounded-full bg-signal px-5 py-3 text-sm font-medium text-ink transition hover:bg-signal-soft">
              Request a platform briefing
              <ArrowRight />
            </a>
            <a href="#platform" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm text-foreground/90 transition hover:border-white/30">
              Tour the platform
            </a>
          </div>
          <dl className="mt-16 grid max-w-lg grid-cols-3 gap-8 border-t border-white/8 pt-8">
            {[
              { k: "600+", v: "Sites under management" },
              { k: "3", v: "Continents, one platform" },
              { k: "99.99%", v: "Uptime SLA" },
            ].map((s) => (
              <div key={s.v}>
                <dt className="font-display text-3xl text-foreground">{s.k}</dt>
                <dd className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="lg:col-span-5">
          <HeroPanel />
        </div>
      </div>
    </section>
  );
}

function HeroPanel() {
  return (
    <div className="relative rounded-2xl border border-white/10 bg-ink-soft/70 p-1 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)] backdrop-blur">
      <div className="rounded-xl bg-ink p-5">
        <div className="flex items-center justify-between border-b border-white/8 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-signal pulse-dot" />
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Portfolio · live</span>
          </div>
          <span className="font-mono text-[11px] text-muted-foreground">v4.12 · region: eu-west</span>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          {[
            { label: "Sites online", value: "618", delta: "+4 today" },
            { label: "Members auth'd", value: "42,187", delta: "94.2%" },
            { label: "Incidents", value: "0", delta: "24h clear" },
          ].map((m) => (
            <div key={m.label} className="rounded-md border border-white/8 bg-white/[0.02] p-3">
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{m.label}</div>
              <div className="mt-1 font-display text-2xl">{m.value}</div>
              <div className="mt-1 font-mono text-[10px] text-signal">{m.delta}</div>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-md border border-white/8 bg-white/[0.02] p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Global throughput · 24h</span>
            <span className="font-mono text-[10px] text-signal">1.42 Tbps peak</span>
          </div>
          <svg viewBox="0 0 300 80" className="mt-3 h-20 w-full">
            <defs>
              <linearGradient id="g" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="var(--signal)" stopOpacity="0.5" />
                <stop offset="100%" stopColor="var(--signal)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0,55 C20,45 35,60 55,50 C75,40 90,20 115,28 C140,36 160,60 185,52 C210,44 225,18 250,22 C270,25 285,40 300,32 L300,80 L0,80 Z"
              fill="url(#g)"
            />
            <path
              d="M0,55 C20,45 35,60 55,50 C75,40 90,20 115,28 C140,36 160,60 185,52 C210,44 225,18 250,22 C270,25 285,40 300,32"
              fill="none" stroke="var(--signal)" strokeWidth="1.5"
            />
          </svg>
        </div>

        <ul className="mt-4 space-y-2 font-mono text-[11px]">
          {[
            ["06:41", "eu-lon-14", "policy sync · 42 sites"],
            ["06:39", "us-nyc-08", "firmware rollout complete"],
            ["06:37", "apac-sgp-03", "tenant onboarded · Kestrel"],
          ].map(([t, s, m]) => (
            <li key={s} className="flex items-center gap-3 text-muted-foreground">
              <span className="text-signal">{t}</span>
              <span className="text-foreground/80">{s}</span>
              <span className="truncate">{m}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function TrustBar() {
  const doubled = [...LOGOS, ...LOGOS];
  return (
    <section className="border-b border-white/8 py-10">
      <div className="container-page">
        <p className="eyebrow text-center">Operators standardizing on Isofy</p>
        <div className="mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="marquee-track flex w-max gap-14 whitespace-nowrap">
            {doubled.map((l, i) => (
              <span key={i} className="font-display text-2xl text-muted-foreground/70">{l}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Positioning() {
  return (
    <section id="platform" className="border-b border-white/8 py-28">
      <div className="container-page grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow">01 — The shift</p>
          <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
            The workspace industry grew up. Its infrastructure has to catch up.
          </h2>
        </div>
        <div className="lg:col-span-7 lg:col-start-6 space-y-6 text-lg leading-relaxed text-muted-foreground">
          <p>
            A decade ago, operators ran a handful of buildings on off-the-shelf routers and
            heroic IT. Today, the leaders run hundreds of locations across three continents,
            with enterprise tenants who expect the same network guarantees they get in a
            corporate HQ.
          </p>
          <p className="text-foreground">
            Isofy is the operating layer beneath that portfolio — a single system for
            standardizing networks, enforcing security policy, and delivering carrier-grade
            connectivity at every desk, in every city, under one brand.
          </p>
        </div>
      </div>
    </section>
  );
}

const PILLARS = [
  {
    n: "01",
    title: "Standardize",
    body:
      "One reference architecture, deployed identically across every location. Site openings that used to take weeks compress into days — with the same policy, hardware profile, and observability from day one.",
    points: ["Zero-touch site provisioning", "Golden hardware profiles", "Portfolio-wide config as code"],
  },
  {
    n: "02",
    title: "Secure",
    body:
      "Tenant isolation, identity-aware segmentation, and continuous compliance across the estate. Built for operators whose customers demand SOC 2, ISO 27001, and enterprise VPN reachability out of the box.",
    points: ["Per-tenant micro-segmentation", "SSO, SCIM & directory federation", "SOC 2 Type II · ISO 27001"],
  },
  {
    n: "03",
    title: "Operate",
    body:
      "Portfolio-scale telemetry, incident response, and managed NOC coverage. Your operations team sees every site, every tenant, and every anomaly through one pane — with humans on call when it matters.",
    points: ["24/7 managed NOC", "Cross-site incident correlation", "Executive-ready reporting"],
  },
];

function Platform() {
  return (
    <section className="border-b border-white/8 py-28">
      <div className="container-page">
        <div className="flex items-end justify-between gap-8">
          <div>
            <p className="eyebrow">02 — Platform</p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight md:text-5xl">
              A three-layer platform, purpose-built for portfolio-scale operators.
            </h2>
          </div>
          <a href="#demo" className="hidden shrink-0 text-sm text-muted-foreground hover:text-foreground md:inline-flex">
            See the reference architecture →
          </a>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-3">
          {PILLARS.map((p) => (
            <article key={p.n} className="group relative bg-background p-8 transition hover:bg-ink-soft">
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-xs text-signal">{p.n}</span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Layer</span>
              </div>
              <h3 className="mt-6 font-display text-3xl">{p.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              <ul className="mt-8 space-y-2 border-t border-white/8 pt-6">
                {p.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2 text-sm">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal" />
                    <span className="text-foreground/90">{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductSurface() {
  return (
    <section className="border-b border-white/8 py-28">
      <div className="container-page grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">03 — System of record</p>
          <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
            Every site. Every tenant. Every packet — accountable.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Isofy replaces the patchwork of spreadsheets, disparate dashboards, and vendor
            portals that portfolio operators inherit at scale. One truth for your ops team,
            your security team, and your executives.
          </p>
          <ul className="mt-10 space-y-5">
            {[
              ["Portfolio inventory", "Every switch, AP, circuit, and SIM — reconciled nightly."],
              ["Tenant lifecycle", "Onboard, isolate, and offboard members and companies in minutes."],
              ["Change control", "Peer-reviewed, auditable configuration across the entire estate."],
              ["Financial telemetry", "Bandwidth, licensing, and connectivity cost per site and per tenant."],
            ].map(([t, d]) => (
              <li key={t} className="grid grid-cols-[auto_1fr] gap-4 border-t border-white/8 pt-5">
                <span className="font-mono text-xs text-signal">→</span>
                <div>
                  <div className="text-sm font-medium text-foreground">{t}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{d}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <SurfaceMock />
        </div>
      </div>
    </section>
  );
}

function SurfaceMock() {
  const sites = [
    ["LON-14", "London · Shoreditch", 412, "healthy"],
    ["LON-22", "London · King's Cross", 388, "healthy"],
    ["PAR-05", "Paris · 8e", 276, "healthy"],
    ["BER-03", "Berlin · Mitte", 214, "degraded"],
    ["NYC-08", "New York · SoHo", 502, "healthy"],
    ["SFO-02", "San Francisco · SoMa", 341, "healthy"],
    ["SGP-03", "Singapore · CBD", 297, "healthy"],
    ["SYD-01", "Sydney · Barangaroo", 188, "healthy"],
  ] as const;
  return (
    <div className="rounded-2xl border border-white/10 bg-ink-soft/60 p-1 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)]">
      <div className="rounded-xl bg-ink">
        <div className="flex items-center justify-between border-b border-white/8 px-5 py-3">
          <div className="flex items-center gap-3 font-mono text-[11px] text-muted-foreground">
            <span className="text-signal">isofy /</span> portfolio / sites
          </div>
          <div className="flex gap-2 font-mono text-[10px] text-muted-foreground">
            <span className="rounded border border-white/10 px-2 py-0.5">EMEA</span>
            <span className="rounded border border-white/10 px-2 py-0.5">NA</span>
            <span className="rounded border border-white/10 px-2 py-0.5">APAC</span>
          </div>
        </div>
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-white/8 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              <th className="px-5 py-3 font-normal">Site</th>
              <th className="py-3 font-normal">Location</th>
              <th className="py-3 text-right font-normal">Members</th>
              <th className="px-5 py-3 text-right font-normal">Status</th>
            </tr>
          </thead>
          <tbody>
            {sites.map(([id, loc, m, status]) => (
              <tr key={id} className="border-b border-white/5 last:border-0 transition hover:bg-white/[0.03]">
                <td className="px-5 py-3.5 font-mono text-xs text-foreground">{id}</td>
                <td className="py-3.5 text-foreground/90">{loc}</td>
                <td className="py-3.5 text-right font-mono text-xs text-muted-foreground">{m.toLocaleString()}</td>
                <td className="px-5 py-3.5 text-right">
                  <span className={"inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest " + (status === "healthy" ? "text-signal" : "text-amber-400")}>
                    <span className={"h-1.5 w-1.5 rounded-full " + (status === "healthy" ? "bg-signal" : "bg-amber-400")} />
                    {status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Enterprise() {
  const rows = [
    { t: "Identity & access", d: "SAML/OIDC SSO, SCIM provisioning, directory federation, service accounts, granular RBAC." },
    { t: "Data & residency", d: "Regional data planes in EMEA, NA, and APAC. Tenant-scoped retention and export APIs." },
    { t: "Compliance", d: "SOC 2 Type II, ISO 27001, GDPR, CCPA. Annual third-party penetration testing." },
    { t: "Integrations", d: "REST + webhooks. Native connectors for Nexudus, OfficeRnD, HubSpot, Salesforce, Okta." },
    { t: "Change control", d: "Version-controlled network policy, staged rollouts, one-click portfolio rollback." },
    { t: "SLAs", d: "99.99% platform uptime. 15-minute P1 response with named enterprise TAM." },
  ];
  return (
    <section id="enterprise" className="border-b border-white/8 py-28">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">04 — Enterprise</p>
            <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
              Built to pass procurement, security, and the board.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              The controls, contracts, and evidence your enterprise tenants — and your own
              risk committee — require. Nothing bolted on.
            </p>
          </div>
          <dl className="lg:col-span-7 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
            {rows.map((r) => (
              <div key={r.t} className="bg-background p-6">
                <dt className="font-display text-xl">{r.t}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Global() {
  const pins: [string, string, number, number][] = [
    ["SFO", "San Francisco", 18, 42],
    ["NYC", "New York", 27, 38],
    ["LON", "London", 47, 32],
    ["PAR", "Paris", 49, 34],
    ["BER", "Berlin", 52, 34],
    ["DXB", "Dubai", 58, 46],
    ["SGP", "Singapore", 74, 55],
    ["HKG", "Hong Kong", 77, 46],
    ["SYD", "Sydney", 84, 70],
    ["TOR", "Toronto", 25, 34],
  ];
  return (
    <section id="global" className="relative border-b border-white/8 py-28">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">05 — Global footprint</p>
            <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
              Three regions. One platform. Regional data planes where you operate.
            </h2>
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-white/8 pt-8">
              {[
                ["North America", "212 sites"],
                ["EMEA", "284 sites"],
                ["APAC", "122 sites"],
              ].map(([r, n]) => (
                <div key={r}>
                  <div className="font-display text-2xl">{n}</div>
                  <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{r}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-ink-soft/60">
              <div className="absolute inset-0 grid-lines opacity-70" aria-hidden />
              {pins.map((p) => (
                <div key={p[0]} className="absolute" style={{ left: `${p[2]}%`, top: `${p[3]}%` }}>
                  <div className="relative">
                    <span className="absolute inset-0 -m-1.5 rounded-full bg-signal/30 pulse-dot" />
                    <span className="relative block h-2 w-2 rounded-full bg-signal" />
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 whitespace-nowrap font-mono text-[10px] text-muted-foreground">
                      {p[0]} · {p[1]}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CaseStudy() {
  return (
    <section id="customers" className="border-b border-white/8 py-28">
      <div className="container-page grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">06 — In production</p>
          <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
            "We consolidated 14 vendors down to Isofy — and cut our per-site opening time by 62%."
          </h2>
          <div className="mt-8 border-t border-white/8 pt-6">
            <div className="font-medium">Priya Menon</div>
            <div className="text-sm text-muted-foreground">VP Technology · Meridian Workspaces · 187 sites, 4 continents</div>
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
          {[
            ["62%", "Faster site openings"],
            ["14 → 1", "Vendors consolidated"],
            ["99.99%", "Portfolio uptime"],
            ["$4.1M", "Annual run-rate saved"],
          ].map(([k, v]) => (
            <div key={v} className="bg-background p-8">
              <div className="font-display text-4xl text-signal">{k}</div>
              <div className="mt-2 text-sm text-muted-foreground">{v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Evolution() {
  const rows = [
    ["Deployment", "Site-by-site, custom per building", "One reference architecture, portfolio-wide"],
    ["Tenants", "Members on shared VLANs", "Per-tenant micro-segmentation with SSO"],
    ["Operations", "IT tickets per location", "Managed NOC, 24/7, cross-site correlation"],
    ["Reporting", "Spreadsheets and vendor portals", "Board-ready portfolio telemetry"],
    ["Compliance", "Point-in-time attestations", "Continuous SOC 2 · ISO 27001 evidence"],
  ];
  return (
    <section id="company" className="border-b border-white/8 py-28">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">07 — SMB to enterprise</p>
          <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
            The difference between running buildings and operating a portfolio.
          </h2>
        </div>
        <div className="mt-14 overflow-hidden rounded-2xl border border-white/10">
          <div className="grid grid-cols-[1.2fr_1.4fr_1.4fr] items-center border-b border-white/8 bg-white/[0.02] px-6 py-4 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            <span>Discipline</span>
            <span>Legacy operator</span>
            <span className="text-signal">On Isofy</span>
          </div>
          {rows.map(([d, a, b], i) => (
            <div key={d} className={"grid grid-cols-[1.2fr_1.4fr_1.4fr] items-start gap-4 px-6 py-6 " + (i < rows.length - 1 ? "border-b border-white/5" : "")}>
              <div className="font-display text-lg">{d}</div>
              <div className="text-sm text-muted-foreground">{a}</div>
              <div className="text-sm text-foreground">{b}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="demo" className="relative overflow-hidden py-28">
      <div className="absolute inset-0 grid-lines opacity-60" aria-hidden />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(closest-side, var(--signal), transparent 70%)" }}
        aria-hidden
      />
      <div className="container-page relative text-center">
        <p className="eyebrow">Enterprise briefing</p>
        <h2 className="mx-auto mt-4 max-w-3xl font-display text-5xl leading-[1.05] md:text-6xl">
          Bring your portfolio strategy. We'll bring the reference architecture.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
          A 45-minute working session with Isofy's field engineering team. We'll map your
          current estate, identify consolidation opportunities, and share what a portfolio
          rollout looks like end-to-end.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href="#" className="group inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3.5 text-sm font-medium text-ink transition hover:bg-signal-soft">
            Book an enterprise briefing
            <ArrowRight />
          </a>
          <a href="#" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm transition hover:border-white/30">
            Download the security overview (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const cols = [
    ["Platform", ["Standardize", "Secure", "Operate", "Integrations", "Reference architecture"]],
    ["Enterprise", ["Security & compliance", "SLAs", "Data residency", "Procurement"]],
    ["Company", ["About", "Customers", "Press", "Careers", "Contact"]],
    ["Resources", ["Documentation", "API reference", "Status", "Trust center"]],
  ] as const;
  return (
    <footer className="border-t border-white/8 bg-background">
      <div className="container-page py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <LogoMark />
              <span className="font-display text-2xl">isofy</span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              The network operating layer for portfolio-scale flexible workspace operators.
              Standardize, secure, and manage every location — as one.
            </p>
            <div className="mt-8 flex items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              <span className="rounded border border-white/10 px-2 py-1">SOC 2 · Type II</span>
              <span className="rounded border border-white/10 px-2 py-1">ISO 27001</span>
              <span className="rounded border border-white/10 px-2 py-1">GDPR</span>
            </div>
          </div>
          <div className="lg:col-span-8 grid grid-cols-2 gap-8 md:grid-cols-4">
            {cols.map(([h, items]) => (
              <div key={h}>
                <div className="font-mono text-[10px] uppercase tracking-widest text-signal">{h}</div>
                <ul className="mt-4 space-y-2.5">
                  {items.map((i) => (
                    <li key={i}>
                      <a href="#" className="text-sm text-muted-foreground transition hover:text-foreground">{i}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/8 pt-8 text-xs text-muted-foreground md:flex-row md:items-center">
          <span>© {new Date().getFullYear()} Isofy Ltd. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Trust</a>
            <span className="font-mono">London · New York · Singapore</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
