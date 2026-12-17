import {
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  Layers,
  ShieldCheck,
} from "lucide-react";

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
              Built for high-velocity retail, clinics, and B2B operations.
            </h2>
          </div>
          <p className="max-w-[44ch] text-sm leading-relaxed text-neutral-600">
            Reference architectures deployed across our core verticals—combining
            acquisition creative with automated order, booking, and ERP systems.
          </p>
        </div>

        {/* Alternating Editorial Rows */}
        <div className="mt-16 divide-y divide-neutral-200 border-t border-neutral-200">
          {/* Row 01: E-Commerce & Fashion (Text Left, Mockup Right) */}
          <article className="grid items-center gap-10 py-16 lg:grid-cols-12 lg:gap-14 lg:py-20">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-neutral-500">
                <span>Blueprint 01</span>
                <span>·</span>
                <span>E-Commerce &amp; Fashion</span>
              </div>
              <h3 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-[#0A0A0A] sm:text-3xl">
                Lina Atelier — Ad-to-Courier Pipeline
              </h3>
              <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-neutral-600 sm:text-base">
                Paired monthly fashion shoots and sponsored Reels with a 24/7
                Darija/French AI chatbot, automated WhatsApp COD confirmation,
                and direct Yalidine API parcel creation. Eliminated missed night
                DMs and cut costly return rates.
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-neutral-200 pt-6">
                <div>
                  <dt className="font-mono text-2xl font-medium text-[#0A0A0A]">
                    +140%
                  </dt>
                  <dd className="mt-1 font-mono text-xs uppercase tracking-wider text-neutral-500">
                    Confirmed orders
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-2xl font-medium text-[#0A0A0A]">
                    6.1%
                  </dt>
                  <dd className="mt-1 font-mono text-xs uppercase tracking-wider text-neutral-500">
                    COD return rate
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  "Reels Production",
                  "AI Chatbot",
                  "WhatsApp COD",
                  "Yalidine API",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-neutral-200 bg-white px-2.5 py-1 font-mono text-xs text-neutral-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
                <div className="flex items-center justify-between border-b border-neutral-200 bg-[#FAFAFA] px-4 py-2.5 font-mono text-xs text-neutral-500">
                  <span>lina-atelier / order-pipeline</span>
                  <span className="inline-flex items-center gap-1.5 text-[#0A0A0A]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                    Auto-sync active
                  </span>
                </div>
                <div className="grid gap-5 p-5 sm:grid-cols-[1.25fr_0.75fr] sm:p-6">
                  <div className="space-y-2.5">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                      Automated COD Queue
                    </div>
                    {[
                      {
                        id: "#1284",
                        customer: "Amina B. · Oran",
                        amount: "6 800 DA",
                        state: "Yalidine synced",
                        active: true,
                      },
                      {
                        id: "#1283",
                        customer: "Yacine K. · Alger",
                        amount: "7 200 DA",
                        state: "Confirmed WA",
                        active: true,
                      },
                      {
                        id: "#1282",
                        customer: "Sara M. · Sétif",
                        amount: "4 500 DA",
                        state: "Follow-up sent",
                        active: false,
                      },
                      {
                        id: "#1281",
                        customer: "Karim T. · Blida",
                        amount: "5 600 DA",
                        state: "Delivered",
                        active: false,
                      },
                    ].map((order) => (
                      <div
                        key={order.id}
                        className="flex items-center justify-between rounded-md border border-neutral-200 bg-[#FAFAFA] px-3 py-2.5"
                      >
                        <div>
                          <div className="font-mono text-xs font-medium text-[#0A0A0A]">
                            {order.id}{" "}
                            <span className="font-sans font-normal text-neutral-600">
                              {order.customer}
                            </span>
                          </div>
                          <div className="font-mono text-[11px] text-neutral-500">
                            {order.amount}
                          </div>
                        </div>
                        <span
                          className={`font-mono text-[11px] ${
                            order.active
                              ? "font-medium text-[#2563EB]"
                              : "text-neutral-600"
                          }`}
                        >
                          {order.state}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Mobile Confirmation Card */}
                  <div className="flex flex-col justify-between rounded-lg border border-neutral-200 bg-[#FAFAFA] p-4">
                    <div>
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                        <span>WhatsApp Bot</span>
                        <span>24/7</span>
                      </div>
                      <div className="mt-3 rounded-md border border-neutral-200 bg-white p-3">
                        <div className="text-xs font-medium text-[#0A0A0A]">
                          Order #1284 Verified
                        </div>
                        <div className="mt-1 font-mono text-[11px] text-neutral-500">
                          Reply: &quot;1 - Confirm&quot;
                        </div>
                        <div className="mt-3 flex items-center justify-between border-t border-neutral-200 pt-2.5 font-mono text-[11px]">
                          <span className="text-neutral-500">Parcel</span>
                          <span className="inline-flex items-center gap-1 text-[#2563EB]">
                            <CheckCircle2 size={14} strokeWidth={1.5} />
                            YAL-9482
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 border-t border-neutral-200 pt-3">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                        Confirmation Rate
                      </div>
                      <div className="mt-1 font-mono text-xl font-medium text-[#0A0A0A]">
                        91.4%
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* Row 02: Beauty & Aesthetics (Mockup Left, Text Right) */}
          <article className="grid items-center gap-10 py-16 lg:grid-cols-12 lg:gap-14 lg:py-20">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
                <div className="flex items-center justify-between border-b border-neutral-200 bg-[#FAFAFA] px-4 py-2.5 font-mono text-xs text-neutral-500">
                  <span className="inline-flex items-center gap-2">
                    <CalendarCheck size={14} strokeWidth={1.5} />
                    noor-clinic / booking-engine
                  </span>
                  <span>WhatsApp reminders active</span>
                </div>
                <div className="p-5 sm:p-6">
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "No-Show Rate", value: "4.2%", delta: "-64%" },
                      { label: "Auto-Booked", value: "84%", delta: "+3.1x" },
                      { label: "Retention", value: "68%", delta: "+29pt" },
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
                          {kpi.delta}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Schedule & Automated Reminder Log */}
                  <div className="mt-5 overflow-hidden rounded-md border border-neutral-200">
                    <div className="grid grid-cols-12 border-b border-neutral-200 bg-[#FAFAFA] px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                      <span className="col-span-2">Time</span>
                      <span className="col-span-5">Appointment</span>
                      <span className="col-span-5 text-right">
                        WhatsApp Automation
                      </span>
                    </div>
                    <div className="divide-y divide-neutral-200 text-xs">
                      {[
                        {
                          time: "10:00",
                          slot: "Consultation — Meriem S.",
                          auto: "Confirmed 24h prior",
                          confirmed: true,
                        },
                        {
                          time: "11:30",
                          slot: "Laser Session — Ines R.",
                          auto: "Confirmed 2h prior",
                          confirmed: true,
                        },
                        {
                          time: "14:00",
                          slot: "Follow-up — Nadia H.",
                          auto: "Rescheduled via bot",
                          confirmed: false,
                        },
                        {
                          time: "15:30",
                          slot: "Skin Care — Lina D.",
                          auto: "Loyalty promo sent",
                          confirmed: true,
                        },
                      ].map((row) => (
                        <div
                          key={row.time}
                          className="grid grid-cols-12 items-center bg-white px-3 py-2.5"
                        >
                          <span className="col-span-2 font-mono text-neutral-500">
                            {row.time}
                          </span>
                          <span className="col-span-5 truncate font-medium text-[#0A0A0A]">
                            {row.slot}
                          </span>
                          <span
                            className={`col-span-5 text-right font-mono text-[11px] ${
                              row.confirmed
                                ? "text-[#2563EB]"
                                : "text-neutral-500"
                            }`}
                          >
                            {row.auto}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-5">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-neutral-500">
                <span>Blueprint 02</span>
                <span>·</span>
                <span>Beauty &amp; Aesthetics</span>
              </div>
              <h3 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-[#0A0A0A] sm:text-3xl">
                Noor Clinic — Automated Booking &amp; Reminders
              </h3>
              <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-neutral-600 sm:text-base">
                Replaced phone-only scheduling with a self-serve booking flow
                linked to sponsored Instagram campaigns and automated 24h/2h
                WhatsApp reminders. Kept the calendar full while freeing front
                desk staff.
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-neutral-200 pt-6">
                <div>
                  <dt className="font-mono text-2xl font-medium text-[#0A0A0A]">
                    -64%
                  </dt>
                  <dd className="mt-1 font-mono text-xs uppercase tracking-wider text-neutral-500">
                    Missed appointments
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-2xl font-medium text-[#0A0A0A]">
                    3 weeks
                  </dt>
                  <dd className="mt-1 font-mono text-xs uppercase tracking-wider text-neutral-500">
                    Design to launch
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  "Booking Web App",
                  "WhatsApp API",
                  "Brand Identity",
                  "Meta Ads",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-neutral-200 bg-white px-2.5 py-1 font-mono text-xs text-neutral-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>

          {/* Row 03: Custom B2B Software (Text Left, Mockup Right) */}
          <article className="grid items-center gap-10 py-16 lg:grid-cols-12 lg:gap-14 lg:py-20">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-neutral-500">
                <span>Blueprint 03</span>
                <span>·</span>
                <span>Custom Software &amp; CRM</span>
              </div>
              <h3 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-[#0A0A0A] sm:text-3xl">
                Atlas Distribution — Stock, CRM &amp; Billing Core
              </h3>
              <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-neutral-600 sm:text-base">
                Engineered a custom multi-role web application consolidating
                inventory, B2B invoicing, and sales representative CRM into one
                PostgreSQL-backed workspace—giving leadership real-time margin
                visibility.
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-neutral-200 pt-6">
                <div>
                  <dt className="font-mono text-2xl font-medium text-[#0A0A0A]">
                    4 weeks
                  </dt>
                  <dd className="mt-1 font-mono text-xs uppercase tracking-wider text-neutral-500">
                    MVP launch
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-2xl font-medium text-[#0A0A0A]">
                    99.98%
                  </dt>
                  <dd className="mt-1 font-mono text-xs uppercase tracking-wider text-neutral-500">
                    System uptime
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap gap-2">
                {["Next.js", "PostgreSQL", "Custom CRM", "Role Permissions"].map(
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
                  <span className="inline-flex items-center gap-2">
                    <Layers size={14} strokeWidth={1.5} />
                    atlas.erp / ledger-overview
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-neutral-600">
                    <ShieldCheck
                      size={14}
                      strokeWidth={1.5}
                      className="text-[#2563EB]"
                    />
                    Live PostgreSQL sync
                  </span>
                </div>
                <div className="p-5 sm:p-6">
                  <div className="overflow-hidden rounded-md border border-neutral-200">
                    <div className="grid grid-cols-12 border-b border-neutral-200 bg-[#FAFAFA] px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                      <span className="col-span-4">Account</span>
                      <span className="col-span-3">Stock Sync</span>
                      <span className="col-span-3 text-right">Monthly Vol.</span>
                      <span className="col-span-2 text-right">Status</span>
                    </div>
                    <div className="divide-y divide-neutral-200 text-xs">
                      {[
                        {
                          org: "Oran Retail Hub",
                          stock: "482 SKUs",
                          vol: "1.42M DA",
                          state: "Synced",
                        },
                        {
                          org: "Algiers Central",
                          stock: "910 SKUs",
                          vol: "2.85M DA",
                          state: "Synced",
                        },
                        {
                          org: "Constantine East",
                          stock: "340 SKUs",
                          vol: "980K DA",
                          state: "Invoiced",
                        },
                        {
                          org: "Sétif Wholesale",
                          stock: "275 SKUs",
                          vol: "740K DA",
                          state: "Synced",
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
                            {row.stock}
                          </span>
                          <span className="col-span-3 text-right font-mono text-[#0A0A0A]">
                            {row.vol}
                          </span>
                          <span className="col-span-2 text-right font-mono text-[#2563EB]">
                            {row.state}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-neutral-500">
                    <span>Zero spreadsheet reconciliation · Real-time stock</span>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1 text-[#0A0A0A] hover:text-[#2563EB]"
                    >
                      Request live demo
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
