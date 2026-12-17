import { ArrowUpRight, CheckCircle2, Layers, ShieldCheck } from "lucide-react";

export default function WorkShowcase() {
  return (
    <section
      id="work"
      className="scroll-mt-16 border-t border-neutral-200 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="font-mono text-xs uppercase tracking-wider text-neutral-500">
              02 / Selected Work
            </div>
            <h2 className="mt-4 text-3xl font-medium leading-[1.1] tracking-[-0.03em] text-[#0A0A0A] md:text-5xl">
              Measured outcomes in production.
            </h2>
          </div>
          <p className="max-w-[44ch] text-sm leading-relaxed text-neutral-600">
            Representative software builds and growth engagements shipped with
            founders and product teams.
          </p>
        </div>

        {/* Alternating Editorial Rows */}
        <div className="mt-16 divide-y divide-neutral-200 border-t border-neutral-200">
          {/* Case Study 01: Text Left, Mockup Right */}
          <article className="grid items-center gap-10 py-16 lg:grid-cols-12 lg:gap-14 lg:py-20">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-neutral-500">
                <span>Case 01</span>
                <span>·</span>
                <span>Web &amp; Mobile App</span>
              </div>
              <h3 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-[#0A0A0A] sm:text-3xl">
                Kestrel Field Dispatch
              </h3>
              <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-neutral-600 sm:text-base">
                Replaced fragmented spreadsheets and WhatsApp coordination with
                a real-time dispatch platform and offline-first driver app.
                Engineered, tested, and launched to 120 active couriers in four
                weeks.
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-neutral-200 pt-6">
                <div>
                  <dt className="font-mono text-2xl font-medium text-[#0A0A0A]">
                    4 weeks
                  </dt>
                  <dd className="mt-1 font-mono text-xs uppercase tracking-wider text-neutral-500">
                    MVP to production
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-2xl font-medium text-[#0A0A0A]">
                    3.2x
                  </dt>
                  <dd className="mt-1 font-mono text-xs uppercase tracking-wider text-neutral-500">
                    Faster route dispatch
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap gap-2">
                {["React Native", "Next.js", "PostgreSQL", "WebSockets"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded border border-neutral-200 bg-white px-2.5 py-1 font-mono text-xs text-neutral-600"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
                <div className="flex items-center justify-between border-b border-neutral-200 bg-[#FAFAFA] px-4 py-2.5 font-mono text-xs text-neutral-500">
                  <span>kestrel.ops / live-dispatch</span>
                  <span className="inline-flex items-center gap-1.5 text-[#0A0A0A]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                    120 couriers online
                  </span>
                </div>
                <div className="grid gap-5 p-5 sm:grid-cols-[1.2fr_0.8fr] sm:p-6">
                  {/* Queue Table */}
                  <div className="space-y-2.5">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                      Active Queue
                    </div>
                    {[
                      {
                        code: "KST-904",
                        route: "Hub A -> Sector 04",
                        eta: "12m",
                        state: "En route",
                        active: true,
                      },
                      {
                        code: "KST-905",
                        route: "Hub B -> Downtown",
                        eta: "19m",
                        state: "Assigned",
                        active: false,
                      },
                      {
                        code: "KST-906",
                        route: "Hub A -> Port Terminal",
                        eta: "04m",
                        state: "Delivered",
                        active: false,
                      },
                      {
                        code: "KST-907",
                        route: "Hub C -> Industrial",
                        eta: "27m",
                        state: "Queued",
                        active: false,
                      },
                    ].map((order) => (
                      <div
                        key={order.code}
                        className="flex items-center justify-between rounded-md border border-neutral-200 bg-[#FAFAFA] px-3 py-2.5"
                      >
                        <div>
                          <div className="font-mono text-xs font-medium text-[#0A0A0A]">
                            {order.code}
                          </div>
                          <div className="text-xs text-neutral-500">
                            {order.route}
                          </div>
                        </div>
                        <div className="text-right font-mono">
                          <div
                            className={`text-xs ${
                              order.active
                                ? "font-medium text-[#2563EB]"
                                : "text-neutral-700"
                            }`}
                          >
                            {order.state}
                          </div>
                          <div className="text-[11px] text-neutral-400">
                            ETA {order.eta}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Compact Mobile Preview */}
                  <div className="flex flex-col justify-between rounded-lg border border-neutral-200 bg-[#FAFAFA] p-4">
                    <div>
                      <div className="flex items-center justify-between font-mono text-[11px] text-neutral-500">
                        <span>DRIVER APP</span>
                        <span>v1.8</span>
                      </div>
                      <div className="mt-3 rounded-md border border-neutral-200 bg-white p-3">
                        <div className="text-xs font-medium text-[#0A0A0A]">
                          KST-904 · Priority Drop
                        </div>
                        <div className="mt-1 font-mono text-[11px] text-neutral-500">
                          4.2 km · Proof of delivery ready
                        </div>
                        <div className="mt-3 flex items-center justify-between border-t border-neutral-200 pt-2.5 text-xs">
                          <span className="font-mono text-neutral-500">
                            Sync
                          </span>
                          <span className="inline-flex items-center gap-1 font-mono text-[#2563EB]">
                            <CheckCircle2 size={14} strokeWidth={1.5} />
                            Synced
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 border-t border-neutral-200 pt-3">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                        Daily On-Time Rate
                      </div>
                      <div className="mt-1 font-mono text-xl font-medium text-[#0A0A0A]">
                        98.4%
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* Case Study 02: Mockup Left, Text Right */}
          <article className="grid items-center gap-10 py-16 lg:grid-cols-12 lg:gap-14 lg:py-20">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
                <div className="flex items-center justify-between border-b border-neutral-200 bg-[#FAFAFA] px-4 py-2.5 font-mono text-xs text-neutral-500">
                  <span>meridian.growth / funnel-telemetry</span>
                  <span>90-day cohort</span>
                </div>
                <div className="p-5 sm:p-6">
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "Lead CVR", value: "6.8%", change: "+140%" },
                      { label: "Cost / SQL", value: "$68", change: "-38%" },
                      { label: "Pipeline", value: "$1.4M", change: "+2.6x" },
                    ].map((kpi) => (
                      <div
                        key={kpi.label}
                        className="rounded-md border border-neutral-200 bg-[#FAFAFA] p-3"
                      >
                        <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                          {kpi.label}
                        </div>
                        <div className="mt-1 font-mono text-lg font-medium text-[#0A0A0A]">
                          {kpi.value}
                        </div>
                        <div className="mt-0.5 font-mono text-[11px] text-[#2563EB]">
                          {kpi.change}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Funnel Stage Bars */}
                  <div className="mt-5 space-y-3 rounded-md border border-neutral-200 bg-white p-4">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                      Conversion Funnel Breakdown
                    </div>
                    {[
                      { stage: "01 High-Intent Clicks", count: "42,800", pct: 100 },
                      { stage: "02 Qualified Sessions", count: "26,400", pct: 68 },
                      { stage: "03 Demo Bookings", count: "2,910", pct: 34 },
                      { stage: "04 Closed Revenue", count: "412", pct: 18 },
                    ].map((row, idx) => (
                      <div key={row.stage} className="space-y-1">
                        <div className="flex justify-between font-mono text-xs">
                          <span className="text-neutral-700">{row.stage}</span>
                          <span className="text-[#0A0A0A]">{row.count}</span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-sm bg-neutral-100">
                          <div
                            className={`h-full ${
                              idx === 3 ? "bg-[#2563EB]" : "bg-[#0F172A]"
                            }`}
                            style={{ width: `${row.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-5">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-neutral-500">
                <span>Case 02</span>
                <span>·</span>
                <span>Growth &amp; Acquisition</span>
              </div>
              <h3 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-[#0A0A0A] sm:text-3xl">
                Meridian B2B Acquisition Engine
              </h3>
              <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-neutral-600 sm:text-base">
                Rebuilt the marketing site in Next.js, implemented server-side
                attribution, and restructured paid search around high-intent
                product workflows. Conversion more than doubled within 90 days.
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-neutral-200 pt-6">
                <div>
                  <dt className="font-mono text-2xl font-medium text-[#0A0A0A]">
                    +140%
                  </dt>
                  <dd className="mt-1 font-mono text-xs uppercase tracking-wider text-neutral-500">
                    Lead conversion lift
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-2xl font-medium text-[#0A0A0A]">
                    -38%
                  </dt>
                  <dd className="mt-1 font-mono text-xs uppercase tracking-wider text-neutral-500">
                    Reduction in CAC
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap gap-2">
                {["Next.js", "PostHog", "Server-Side GTM", "Paid Search"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded border border-neutral-200 bg-white px-2.5 py-1 font-mono text-xs text-neutral-600"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </article>

          {/* Case Study 03: Text Left, Mockup Right */}
          <article className="grid items-center gap-10 py-16 lg:grid-cols-12 lg:gap-14 lg:py-20">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-neutral-500">
                <span>Case 03</span>
                <span>·</span>
                <span>Custom SaaS Platform</span>
              </div>
              <h3 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-[#0A0A0A] sm:text-3xl">
                Relay Multi-Tenant Billing Core
              </h3>
              <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-neutral-600 sm:text-base">
                Architected a usage-based billing portal and role-based client
                workspace for a B2B infrastructure provider. Cut manual
                invoicing hours to zero while maintaining strict auditability.
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-neutral-200 pt-6">
                <div>
                  <dt className="font-mono text-2xl font-medium text-[#0A0A0A]">
                    99.98%
                  </dt>
                  <dd className="mt-1 font-mono text-xs uppercase tracking-wider text-neutral-500">
                    Measured uptime
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-2xl font-medium text-[#0A0A0A]">
                    14.2k
                  </dt>
                  <dd className="mt-1 font-mono text-xs uppercase tracking-wider text-neutral-500">
                    Daily active users
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {["TypeScript", "Postgres", "Stripe Billing", "Redis"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="rounded border border-neutral-200 bg-white px-2.5 py-1 font-mono text-xs text-neutral-600"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
                <div className="flex items-center justify-between border-b border-neutral-200 bg-[#FAFAFA] px-4 py-2.5 font-mono text-xs text-neutral-500">
                  <span className="inline-flex items-center gap-2">
                    <Layers size={14} strokeWidth={1.5} />
                    relay.app / billing-ledger
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-neutral-600">
                    <ShieldCheck size={14} strokeWidth={1.5} className="text-[#2563EB]" />
                    Audit log active
                  </span>
                </div>
                <div className="p-5 sm:p-6">
                  <div className="overflow-hidden rounded-md border border-neutral-200">
                    <div className="grid grid-cols-12 border-b border-neutral-200 bg-[#FAFAFA] px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                      <span className="col-span-4">Workspace</span>
                      <span className="col-span-3">Plan</span>
                      <span className="col-span-3 text-right">Usage</span>
                      <span className="col-span-2 text-right">State</span>
                    </div>
                    <div className="divide-y divide-neutral-200 text-xs">
                      {[
                        {
                          org: "Northstar Bio",
                          plan: "Enterprise",
                          usage: "$12,400",
                          state: "Paid",
                        },
                        {
                          org: "Vektor Freight",
                          plan: "Scale",
                          usage: "$4,850",
                          state: "Paid",
                        },
                        {
                          org: "Helios Labs",
                          plan: "Enterprise",
                          usage: "$9,120",
                          state: "Synced",
                        },
                        {
                          org: "Cinder Supply",
                          plan: "Growth",
                          usage: "$2,300",
                          state: "Paid",
                        },
                      ].map((row) => (
                        <div
                          key={row.org}
                          className="grid grid-cols-12 items-center bg-white px-3 py-3"
                        >
                          <span className="col-span-4 font-medium text-[#0A0A0A]">
                            {row.org}
                          </span>
                          <span className="col-span-3 font-mono text-neutral-500">
                            {row.plan}
                          </span>
                          <span className="col-span-3 text-right font-mono text-[#0A0A0A]">
                            {row.usage}
                          </span>
                          <span className="col-span-2 text-right font-mono text-[#2563EB]">
                            {row.state}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-neutral-500">
                    <span>Automated webhook reconciliation · 0 discrepancies</span>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1 text-[#0A0A0A] hover:text-[#2563EB]"
                    >
                      Request architecture brief
                      <ArrowUpRight size={14} strokeWidth={1.5} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
