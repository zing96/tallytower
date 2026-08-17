import { createFileRoute } from "@tanstack/react-router";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const TITLE = "Tallytower — The control room for hotel ownership";
const DESCRIPTION =
  "Tallytower turns hotel financials into owner cash flow. Benchmark every property, forecast twelve months of cash, and act on every anomaly.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const CONTACT = "mailto:tallytower@polsia.app";

function Sparkline({ points, className }: { points: readonly number[]; className?: string }) {
  const w = 120;
  const h = 36;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const span = max - min || 1;
  const stepX = w / (points.length - 1);
  const path = points
    .map((p, i) => {
      const x = i * stepX;
      const y = h - ((p - min) / span) * h;
      return `${i === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ");
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className={className}
      role="presentation"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path d={path} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
    </svg>
  );
}

function DivergenceChip({ value }: { value: string }) {
  const negative = value.trim().startsWith("-");
  return (
    <span
      className={
        negative
          ? "inline-flex items-baseline gap-1 rounded-md border border-destructive/30 bg-destructive/10 px-2 py-0.5 font-display text-caption font-semibold text-destructive tabular-nums"
          : "inline-flex items-baseline gap-1 rounded-md border border-brand-500/30 bg-brand-500/10 px-2 py-0.5 font-display text-caption font-semibold text-brand-600 tabular-nums"
      }
    >
      {value}
    </span>
  );
}

function RoleTile({
  className,
  persona,
  headline,
  bullets,
  emphasis,
}: {
  className?: string;
  persona: string;
  headline: string;
  bullets: readonly string[];
  emphasis?: boolean;
}) {
  return (
    <Card
      className={
        (emphasis
          ? "bg-foreground text-background border-foreground "
          : "bg-card text-card-foreground ") + (className ?? "")
      }
    >
      <CardHeader>
        <CardDescription
          className={
            "font-mono text-caption uppercase tracking-[0.08em] " +
            (emphasis ? "text-brand-300" : "text-brand-600")
          }
        >
          {persona}
        </CardDescription>
        <CardTitle className="font-display text-h3 font-semibold tracking-tight">
          {headline}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2 text-body">
          {bullets.map((b) => (
            <li
              key={b}
              className={`flex gap-2 ${emphasis ? "text-background/85" : "text-muted-foreground"}`}
            >
              <span
                aria-hidden="true"
                className={
                  "mt-2 inline-block size-1 shrink-0 rounded-full " +
                  (emphasis ? "bg-brand-400" : "bg-brand-500")
                }
              />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

function Index() {
  return (
    <main className="relative">
      {/* 1. HERO */}
      <section className="relative overflow-hidden border-b border-border bg-background">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        <div className="container-page relative grid gap-12 py-section-lg lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
          <div className="flex flex-col gap-7">
            <div className="flex items-center gap-3">
              <span className="inline-block size-2 animate-pulse rounded-full bg-brand-500" />
              <p className="text-eyebrow">Owner-first hotel intelligence</p>
            </div>
            <h1 className="text-balance font-display text-display font-bold tracking-tight text-foreground">
              The control room for hotel ownership.
            </h1>
            <p className="max-w-xl text-pretty text-body-lg text-muted-foreground">
              Tallytower turns monthly statements into owner cash flow. We ingest P&amp;L, payroll,
              utilities, PMS, and STR across every property in your portfolio, benchmark them
              against peers, forecast the next twelve months, and surface every action with the
              savings, cost, and payback attached.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="shadow-brand">
                <a
                  href={`${CONTACT}?subject=Tallytower%20access%20request`}
                  aria-label="Request Tallytower access"
                >
                  Request access
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#platform">See how it works</a>
              </Button>
            </div>
            <dl className="mt-2 grid max-w-xl grid-cols-3 gap-x-6 gap-y-3 border-t border-border pt-5 text-caption">
              <div>
                <dt className="text-muted-foreground uppercase tracking-[0.08em]">Inputs</dt>
                <dd className="mt-1 font-display text-h4 font-semibold tabular-nums text-foreground">
                  5 streams
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground uppercase tracking-[0.08em]">
                  Forecast horizon
                </dt>
                <dd className="mt-1 font-display text-h4 font-semibold tabular-nums text-foreground">
                  3–12 mo
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground uppercase tracking-[0.08em]">
                  Benchmark sets
                </dt>
                <dd className="mt-1 font-display text-h4 font-semibold tabular-nums text-foreground">
                  4 layers
                </dd>
              </div>
            </dl>
          </div>

          <div className="relative">
            <Card className="overflow-hidden border-border bg-card text-card-foreground">
              <CardHeader className="border-b border-border bg-muted/40">
                <div className="flex items-center justify-between">
                  <CardTitle className="font-display text-h4 tracking-tight">
                    Portfolio · live
                  </CardTitle>
                  <Badge variant="secondary" className="font-mono text-caption">
                    14 props · 3 brands
                  </Badge>
                </div>
                <CardDescription className="font-mono text-caption">
                  TALLYTOWER · anomalies · forecasts · cash
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-5 p-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="font-mono text-caption uppercase tracking-[0.08em] text-muted-foreground">
                      NOI · MTD
                    </p>
                    <p className="mt-1 font-display text-h3 font-semibold tabular-nums text-foreground">
                      $1.84M
                    </p>
                    <p className="mt-0.5 font-mono text-caption tabular-nums">
                      <span className="text-brand-600">+6.2%</span>{" "}
                      <span className="text-muted-foreground">vs Apr</span>
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-caption uppercase tracking-[0.08em] text-muted-foreground">
                      Cash · 90d fcst
                    </p>
                    <p className="mt-1 font-display text-h3 font-semibold tabular-nums text-foreground">
                      $5.21M
                    </p>
                    <p className="mt-0.5 font-mono text-caption text-muted-foreground">
                      confidence 88%
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-caption uppercase tracking-[0.08em] text-muted-foreground">
                      RevPAR Δ
                    </p>
                    <p className="mt-1 font-display text-h3 font-semibold tabular-nums text-foreground">
                      +2.8 pts
                    </p>
                    <Sparkline
                      points={[98, 101, 99, 104, 108, 110, 113]}
                      className="mt-1 h-9 w-full text-brand-600"
                    />
                  </div>
                  <div>
                    <p className="font-mono text-caption uppercase tracking-[0.08em] text-muted-foreground">
                      Anomalies
                    </p>
                    <p className="mt-1 font-display text-h3 font-semibold tabular-nums text-foreground">
                      7 open
                    </p>
                    <p className="mt-0.5 font-mono text-caption text-muted-foreground">
                      3 high · 4 watch
                    </p>
                  </div>
                </div>

                <div className="rounded-md border border-border bg-background">
                  <div className="flex items-center justify-between border-b border-border px-3 py-2">
                    <p className="font-mono text-caption uppercase tracking-[0.08em] text-muted-foreground">
                      Anomalies · last 24h
                    </p>
                    <p className="font-mono text-caption text-muted-foreground">
                      <span className="text-destructive">HIGH</span> ·{" "}
                      <span className="text-brand-600">WATCH</span>
                    </p>
                  </div>
                  <ul className="divide-y divide-border font-mono text-caption">
                    <li className="flex items-center justify-between gap-3 px-3 py-2">
                      <span className="truncate text-foreground">Laundry · Hampton CLE</span>
                      <span className="shrink-0 text-destructive">+41% comp set</span>
                    </li>
                    <li className="flex items-center justify-between gap-3 px-3 py-2">
                      <span className="truncate text-foreground">Payroll · Marriott DTN</span>
                      <span className="shrink-0 text-brand-600">+6.2% MoM</span>
                    </li>
                    <li className="flex items-center justify-between gap-3 px-3 py-2">
                      <span className="truncate text-foreground">Utility · Hilton CHS</span>
                      <span className="shrink-0 text-destructive">spike $14.2k</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 2. DATA SOURCES */}
      <section aria-label="Data sources we ingest" className="border-b border-border bg-muted/40">
        <div className="container-page py-10">
          <p className="text-eyebrow">One ingestion layer · every source an owner needs</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3 lg:grid-cols-6">
            {(
              [
                ["P&L", "monthly statements"],
                ["PAYROLL", "ADP · Paychex · Paylocity"],
                ["UTILITIES", "electric · gas · water"],
                ["PMS", "Oracle · Mews · Cloudbeds"],
                ["STR", "comp set · market"],
                ["GL", "GL · AP · invoices"],
              ] as const
            ).map(([name, sub]) => (
              <li key={name} className="border-l-2 border-brand-500/40 pl-4">
                <p className="font-display text-h4 font-semibold tracking-[0.02em] text-foreground">
                  {name}
                </p>
                <p className="mt-0.5 font-mono text-caption text-muted-foreground">{sub}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. PLATFORM */}
      <section id="platform" className="border-b border-border bg-background py-section-lg">
        <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="flex flex-col gap-5">
            <p className="text-eyebrow">The platform</p>
            <h2 className="text-balance font-display text-h1 font-bold tracking-tight text-foreground">
              Catch every anomaly — and act on it before it hits the statement.
            </h2>
            <p className="max-w-xl text-body-lg text-muted-foreground">
              Traditional management companies report last month, last week, by brand. We surface
              what changed and why — and ship the recommendation, not the homework.
            </p>
            <ul className="mt-2 space-y-3 text-body-lg">
              {(
                [
                  ["Expense anomalies", "Laundry +41% to comp set, payroll creep, utility spikes."],
                  [
                    "Departmental margins",
                    "Watching GOPPAR erode room-by-room, payroll-line by payroll-line.",
                  ],
                  [
                    "Revenue leakage",
                    "OTA mix that compounds, BAR undercut, channel over-reliance.",
                  ],
                  [
                    "Overstaffing & purchasing",
                    "FTE per occupied room, contract terms that have outlived volume.",
                  ],
                ] as const
              ).map(([title, body]) => (
                <li key={title} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 inline-block size-1.5 shrink-0 rounded-full bg-brand-500"
                  />
                  <div>
                    <p className="font-display font-semibold text-foreground">{title}</p>
                    <p className="text-muted-foreground">{body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <Card className="bg-card text-card-foreground">
            <CardHeader>
              <CardTitle className="font-display text-h3 tracking-tight">
                Continuous benchmarking · Hampton Inn · Cleveland
              </CardTitle>
              <CardDescription>
                Every hotel measured against portfolio, brand, class, and market — every month,
                automatically.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {(
                [
                  ["Portfolio avg", "GOPPAR", "$112"],
                  ["Brand avg", "GOPPAR", "$104"],
                  ["Class avg", "GOPPAR", "$96"],
                  ["Market avg", "GOPPAR", "$89"],
                ] as const
              ).map((row, i) => (
                <div
                  key={row[0]}
                  className="grid grid-cols-[1fr_auto_auto] items-baseline gap-x-4 gap-y-1 border-b border-border pb-3 last:border-b-0 last:pb-0"
                >
                  <p className="font-mono text-caption uppercase tracking-[0.08em] text-muted-foreground">
                    {row[0]}
                  </p>
                  <p className="font-mono text-caption text-muted-foreground">{row[1]}</p>
                  <p className="font-display text-h4 font-semibold tabular-nums text-foreground">
                    {row[2]}
                  </p>
                  {i === 0 && (
                    <p className="col-span-3 -mt-1 text-caption text-brand-600">
                      Tallytower · this property $98 ·{" "}
                      <span className="text-foreground">−12.5% vs portfolio</span>
                    </p>
                  )}
                </div>
              ))}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <DivergenceChip value="-12.5% portfolio" />
                <DivergenceChip value="-5.8% brand" />
                <DivergenceChip value="+10.1% market" />
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 4. FORECASTS */}
      <section
        id="forecasts"
        aria-label="Forecasts"
        className="border-b border-border bg-muted/40 py-section-lg"
      >
        <div className="container-page">
          <div className="max-w-3xl">
            <p className="text-eyebrow">Forecasts</p>
            <h2 className="mt-3 text-balance font-display text-h1 font-bold tracking-tight text-foreground">
              See the next twelve months — before the month does the damage.
            </h2>
            <p className="mt-4 max-w-2xl text-body-lg text-muted-foreground">
              NOI, RevPAR, ADR, occupancy, and cash flow projected three to twelve months out across
              every property, with the confidence interval attached. Predictive alerts fire before
              problems materialize — not the morning after.
            </p>
          </div>

          <Tabs defaultValue="noi" className="mt-10">
            <TabsList className="flex h-auto flex-wrap gap-1 bg-transparent p-0">
              {(
                [
                  ["noi", "NOI"],
                  ["revpar", "RevPAR"],
                  ["adr", "ADR"],
                  ["occ", "Occupancy"],
                  ["cash", "Cash flow"],
                ] as const
              ).map(([id, label]) => (
                <TabsTrigger
                  key={id}
                  value={id}
                  className="rounded-md border border-border bg-card px-4 py-2 font-mono text-caption uppercase tracking-[0.08em] text-muted-foreground data-[state=active]:border-brand-500 data-[state=active]:bg-brand-500/10 data-[state=active]:text-brand-700"
                >
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {(
                [
                  [
                    "This month",
                    "$1.84M",
                    "+$107k vs Apr",
                    [98, 100, 103, 108, 115, 122, 128, 134, 142, 148, 153, 160],
                  ],
                  ["Next quarter", "$4.92M", "+8.4% QoQ", [115, 120, 118, 125, 130, 138, 142]],
                  ["12-month", "$19.4M", "confidence 84%", [100, 108, 112, 120, 131, 140, 152, 166]],
                ] as const
              ).map((row) => (
                <Card key={row[0]} className="bg-card text-card-foreground">
                  <CardHeader>
                    <CardDescription className="font-mono text-caption uppercase tracking-[0.08em]">
                      {row[0]}
                    </CardDescription>
                    <CardTitle className="font-display text-h2 font-semibold tabular-nums tracking-tight">
                      {row[1]}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Sparkline points={row[3]} className="h-16 w-full text-brand-600" />
                    <p className="mt-3 font-mono text-caption text-muted-foreground">{row[2]}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Tabs>
        </div>
      </section>

      {/* 5. RECOMMENDATIONS */}
      <section
        aria-label="Prescriptive recommendations"
        className="border-b border-border bg-background py-section-lg"
      >
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-16">
            <div className="flex flex-col gap-5">
              <p className="text-eyebrow">Prescriptive, not observational</p>
              <h2 className="text-balance font-display text-h1 font-bold tracking-tight text-foreground">
                Every anomaly ships with an action.
              </h2>
              <p className="max-w-xl text-body-lg text-muted-foreground">
                Each recommendation comes with the numbers an owner actually judges by — estimated
                savings, implementation cost, payback period, and a confidence score. The only test
                that matters: does it put more cash on the statement this year?
              </p>
            </div>

            <div className="overflow-x-auto rounded-lg border border-border bg-card text-card-foreground shadow">
              <div className="min-w-[40rem]">
                <div className="grid grid-cols-[1.6fr_repeat(4,minmax(0,1fr))] gap-x-4 border-b border-border bg-muted/40 px-4 py-2 font-mono text-caption uppercase tracking-[0.08em] text-muted-foreground">
                  <span>Action</span>
                  <span className="text-right">Savings</span>
                  <span className="text-right">Cost</span>
                  <span className="text-right">Payback</span>
                  <span className="text-right">Confidence</span>
                </div>
                {(
                  [
                    {
                      action: "Renegotiate laundry contract",
                      property: "Hampton · Cleveland",
                      savings: "$284k/yr",
                      cost: "$0",
                      payback: "60 days",
                      confidence: "92%",
                    },
                    {
                      action: "Reduce Sunday FTE by 1.5",
                      property: "Marriott · DTN",
                      savings: "$118k/yr",
                      cost: "$0",
                      payback: "In-quarter",
                      confidence: "88%",
                    },
                    {
                      action: "Shift OTA mix, +14% direct",
                      property: "Hilton · Charleston",
                      savings: "$209k/yr",
                      cost: "$18k mktg",
                      payback: "4 mo",
                      confidence: "74%",
                    },
                    {
                      action: "CapEx trigger · chiller retrofit",
                      property: "Independent · Asheville",
                      savings: "$96k/yr",
                      cost: "$210k",
                      payback: "26 mo",
                      confidence: "81%",
                    },
                    {
                      action: "Weekend BAR +6%, Q3",
                      property: "Boutique · Providence",
                      savings: "$142k/yr",
                      cost: "$0",
                      payback: "In-quarter",
                      confidence: "69%",
                    },
                  ] as const
                ).map((row, i) => (
                  <div
                    key={row.action}
                    className={
                      "grid grid-cols-[1.6fr_repeat(4,minmax(0,1fr))] gap-x-4 px-4 py-3 font-body text-caption " +
                      (i % 2 === 0 ? "bg-card" : "bg-muted/20")
                    }
                  >
                    <span>
                      <span className="font-display font-semibold text-foreground">
                        {row.action}
                      </span>
                      <span className="ml-2 font-mono text-muted-foreground">{row.property}</span>
                    </span>
                    <span className="text-right font-display font-semibold tabular-nums text-foreground">
                      {row.savings}
                    </span>
                    <span className="text-right font-display tabular-nums text-muted-foreground">
                      {row.cost}
                    </span>
                    <span className="text-right font-mono tabular-nums text-muted-foreground">
                      {row.payback}
                    </span>
                    <span className="text-right font-display font-semibold tabular-nums text-brand-700">
                      {row.confidence}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. ROLES */}
      <section id="roles" className="border-b border-border bg-muted/40 py-section-lg">
        <div className="container-page">
          <div className="max-w-3xl">
            <p className="text-eyebrow">One system · every seat</p>
            <h2 className="mt-3 text-balance font-display text-h1 font-bold tracking-tight text-foreground">
              Five dashboards, one source of truth.
            </h2>
            <p className="mt-4 max-w-2xl text-body-lg text-muted-foreground">
              Owner, asset manager, regional GM, investor, lender — each role sees what they need to
              act on and nothing else. No more misaligned management-company reports.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-[repeat(12,minmax(0,1fr))]">
            <RoleTile
              className="lg:col-span-5"
              persona="Owner"
              headline="What put cash on the statement this year."
              bullets={[
                "Portfolio cash forecast, 12 months",
                "Every open action with savings + payback",
                "Property-level scorecard, monthly",
              ]}
            />
            <RoleTile
              className="lg:col-span-4 lg:col-start-7"
              persona="Asset manager"
              headline="Which properties need a call this week."
              bullets={[
                "Anomaly queue · prioritized",
                "Comp-set drift, brand-by-brand",
                "MIP tracking vs plan",
              ]}
            />
            <RoleTile
              className="lg:col-span-3 lg:col-start-11"
              persona="Regional GM"
              headline="What the brand lost last month, and why."
              bullets={["Departmental margins", "Overstaffing signals", "OTA mix and rate posture"]}
            />
            <RoleTile
              className="lg:col-span-4 lg:col-start-1"
              persona="Investor"
              headline="Net cash yield, quarterly, no surprises."
              bullets={[
                "Net cash yield forward 12m",
                "Variance to underwriting",
                "Exit-readiness markers",
              ]}
            />
            <RoleTile
              className="lg:col-span-8 lg:col-start-5"
              persona="Lender"
              headline="DSCR and cash coverage, attested."
              bullets={[
                "Forward DSCR · monthly, attested",
                "Debt service coverage, property-by-property",
                "Audit-grade trail on numbers, no re-keying",
              ]}
              emphasis
            />
          </div>
        </div>
      </section>

      {/* 7. COPILOT */}
      <section id="copilot" className="border-b border-border bg-background py-section-lg">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
            <div className="flex flex-col gap-5">
              <p className="text-eyebrow">Copilot</p>
              <h2 className="text-balance font-display text-h1 font-bold tracking-tight text-foreground">
                Ask in plain English. Get the answer an owner can act on.
              </h2>
              <p className="max-w-xl text-body-lg text-muted-foreground">
                Powered by a vector store, RAG over your portfolio&apos;s own numbers, and a
                continuously trained agent framework. Sharper with every property added.
              </p>
              <Button asChild variant="outline" className="self-start">
                <a href={`${CONTACT}?subject=Tallytower%20copilot%20demo`}>
                  Request a copilot demo
                </a>
              </Button>
            </div>

            <div className="space-y-5">
              {(
                [
                  {
                    ask: "Why did payroll jump in May?",
                    answer:
                      "Two drivers. Marriott DTN added a temporary FTE during conference week (+$8.4k). Hilton CHS extended housekeeping to cover a 14-point occupancy lift (+$5.1k, recouped by revenue). Noise in accounts elsewhere — within ±1%.",
                    next: "Repeat April staffing plan at Marriott DTN in Q4.",
                  },
                  {
                    ask: "Which GM should be replaced?",
                    answer:
                      "Two GMs are under-performing portfolio GOPPAR by more than 2σ across 4 of the last 5 months, with comp-set drift widening in both markets. Neither gap is explained by seasonality or renovation disruption.",
                    next: "Open a performance review at Hampton CLE and Hilton CHS.",
                  },
                  {
                    ask: "What should I do next month?",
                    answer:
                      "Three actions have the strongest payback this quarter: renegotiate the Hampton CLE laundry contract (60-day payback, $284k/yr), reduce Sunday FTE by 1.5 at Marriott DTN (in-quarter, $118k/yr), and shift OTA mix at Hilton CHS (4 mo, $209k/yr).",
                    next: "Open all three on the actions board.",
                  },
                ] as const
              ).map((row) => (
                <div key={row.ask} className="border-l-2 border-brand-500/60 pl-5">
                  <p className="font-mono text-caption uppercase tracking-[0.08em] text-muted-foreground">
                    You ask
                  </p>
                  <p className="mt-1 font-display text-h4 font-semibold tracking-tight text-foreground">
                    “{row.ask}”
                  </p>
                  <p className="mt-3 font-mono text-caption uppercase tracking-[0.08em] text-brand-600">
                    Tallytower answers
                  </p>
                  <p className="mt-1 text-body text-foreground">{row.answer}</p>
                  <p className="mt-3 text-caption text-muted-foreground">
                    <span className="font-mono uppercase tracking-[0.08em] text-brand-600">
                      Next action
                    </span>{" "}
                    · {row.next}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section
        id="faq"
        aria-label="FAQ"
        className="border-b border-border bg-muted/40 py-section-lg"
      >
        <div className="container-page max-w-3xl">
          <p className="text-eyebrow">Questions owners ask first</p>
          <h2 className="mt-3 text-balance font-display text-h1 font-bold tracking-tight text-foreground">
            Frequently asked.
          </h2>
          <Accordion type="single" collapsible defaultValue="data" className="mt-8">
            {(
              [
                {
                  id: "data",
                  q: "What data does Tallytower ingest?",
                  a: "Monthly P&L statements, payroll exports (ADP, Paychex, Paylocity), utility invoices, PMS ledgers (Oracle, Mews, Cloudbeds), STR reports, GL and AP. New sources ship on request — no re-keying.",
                },
                {
                  id: "horizon",
                  q: "What does the forecast cover?",
                  a: "NOI, RevPAR, ADR, occupancy, and cash flow projected three to twelve months out across every property. Each forecast carries a confidence interval so you can read the noise.",
                },
                {
                  id: "integrations",
                  q: "How does Tallytower benchmark?",
                  a: "Every hotel is measured against four layers — portfolio, brand, class, and market — continuously, with deviation surfaced before it shows up in margin erosion.",
                },
                {
                  id: "security",
                  q: "Where does the data live?",
                  a: "Tenant-isolated, encrypted in transit and at rest, with full audit trails. Lender-grade attestation is standard, not an upgrade.",
                },
                {
                  id: "rollout",
                  q: "How long does onboarding take?",
                  a: "Most portfolios are live in under four weeks. We start with one property, get the integration right, and roll portfolio-wide.",
                },
              ] as const
            ).map((row) => (
              <AccordionItem key={row.id} value={row.id} className="border-border">
                <AccordionTrigger className="text-left font-display text-body-lg font-semibold text-foreground hover:no-underline">
                  {row.q}
                </AccordionTrigger>
                <AccordionContent className="text-body text-muted-foreground">
                  {row.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* 9. FINAL CTA */}
      <section className="relative overflow-hidden border-b border-border bg-foreground text-background">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--brand-500) 1px, transparent 1px), linear-gradient(to bottom, var(--brand-500) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="container-page relative grid gap-8 py-section-lg lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
          <div>
            <p className="font-mono text-caption uppercase tracking-[0.08em] text-brand-300">
              Owners don&apos;t run hotels. We run the numbers behind them.
            </p>
            <h2 className="mt-4 text-balance font-display text-display font-bold tracking-tight text-background">
              Get Tallytower on your portfolio.
            </h2>
            <p className="mt-5 max-w-xl text-body-lg text-background/80">
              We onboard one property at a time, get the integration right, then roll
              portfolio-wide. Usually under four weeks.
            </p>
          </div>
          <div className="flex flex-col gap-3 lg:items-end">
            <Button
              asChild
              size="lg"
              className="bg-brand-500 text-primary-foreground shadow-brand hover:bg-brand-400"
            >
              <a
                href={`${CONTACT}?subject=Tallytower%20access%20request`}
                aria-label="Request Tallytower access"
              >
                Request access
              </a>
            </Button>
            <p className="font-mono text-caption text-background/70">tallytower@polsia.app</p>
          </div>
        </div>
      </section>
    </main>
  );
}
