"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";

interface Capability {
  index: string;
  id: string;
  title: string;
  shortDesc: string;
  badge?: string;
  summary: string;
  deliverables: string[];
  stack: string[];
  timeline: string;
  outcome: string;
}

const capabilities: Capability[] = [
  {
    index: "01",
    id: "software",
    title: "Custom Software & Apps",
    shortDesc:
      "Production web platforms, native-feel mobile apps, and internal operational tools.",
    summary:
      "We engineer software built for daily operational load, not throwaway prototypes. From customer-facing iOS/Android applications to multi-tenant web platforms and APIs, every codebase is typed, tested, and ready for your team to own.",
    deliverables: [
      "Full-stack web applications & client portals",
      "Cross-platform iOS & Android mobile apps",
      "Internal ERP, dispatch, and workflow software",
      "API architecture, billing, and third-party integrations",
      "Automated CI/CD, observability, and zero-downtime deploys",
      "Design systems built in reusable Tailwind & React primitives",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "React Native",
      "PostgreSQL",
      "Node.js",
      "Stripe",
    ],
    timeline: "4–10 weeks to v1.0",
    outcome: "Production codebase with full ownership",
  },
  {
    index: "02",
    id: "growth",
    title: "Growth & Marketing Systems",
    shortDesc:
      "Paid acquisition, conversion engineering, and attribution tied directly to revenue.",
    summary:
      "Marketing fails when it is disconnected from product and data. We build end-to-end acquisition systems—high-converting landing architectures, paid search and social pipelines, and server-side tracking that measures real pipeline impact.",
    deliverables: [
      "High-velocity landing pages & CRO experiments",
      "Paid acquisition across Google, Meta, and LinkedIn",
      "Server-side conversion tracking & attribution models",
      "CRM pipeline automation & lead routing",
      "Lifecycle email and retention sequences",
      "Weekly executive reporting on CAC, ROAS, and payback",
    ],
    stack: [
      "Server-Side GTM",
      "PostHog",
      "Meta Ads API",
      "Google Ads",
      "HubSpot",
      "Segment",
    ],
    timeline: "2 weeks to live campaigns",
    outcome: "Lower CAC and measurable pipeline lift",
  },
  {
    index: "03",
    id: "strategy",
    title: "Product Strategy & Upcoming SaaS",
    shortDesc:
      "Technical architecture roadmaps today, unified into the Insight Pro platform.",
    badge: "Private Beta",
    summary:
      "Every studio engagement informs the Insight Pro SaaS platform—our upcoming operational suite unifying product telemetry, release tracking, and growth attribution in a single workspace. Studio partners receive early access and direct roadmap alignment.",
    deliverables: [
      "Technical discovery, scoping, and system architecture",
      "MVP prioritization and build-vs-buy audits",
      "Event taxonomy and product analytics instrumentation",
      "Scalability reviews for post-seed and Series A teams",
      "Early access to Insight Pro unified analytics workspace",
      "Dedicated engineering and growth advisory retainers",
    ],
    stack: [
      "Architecture RFCs",
      "Telemetry SDK",
      "Attribution API",
      "Data Warehousing",
      "SOC2 Readiness",
    ],
    timeline: "1–2 week technical sprint",
    outcome: "De-risked roadmap & platform readiness",
  },
];

export default function Capabilities() {
  const [selectedId, setSelectedId] = useState<string>(capabilities[0].id);
  const active =
    capabilities.find((item) => item.id === selectedId) ?? capabilities[0];

  return (
    <section
      id="capabilities"
      className="scroll-mt-16 border-t border-neutral-200 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="font-mono text-xs uppercase tracking-wider text-neutral-500">
            01 / Capabilities
          </div>
          <h2 className="mt-4 text-3xl font-medium leading-[1.1] tracking-[-0.03em] text-[#0A0A0A] md:text-5xl">
            Product engineering and growth, architected as one system.
          </h2>
          <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-neutral-600">
            Most studios hand off a codebase and disappear, or run ad campaigns
            without touching the product. We operate across both layers so
            acquisition and software reinforce each other.
          </p>
        </div>

        {/* Asymmetric 2-Column Interactive Layout */}
        <div className="mt-14 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Vertical Index Selector */}
          <div
            role="tablist"
            aria-label="Core capabilities"
            className="divide-y divide-neutral-200 border-y border-neutral-200 lg:col-span-5"
          >
            {capabilities.map((cap) => {
              const isSelected = cap.id === active.id;
              return (
                <button
                  key={cap.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(cap.id)}
                  className={`group relative flex w-full flex-col items-start px-5 py-6 text-left transition-colors ${
                    isSelected
                      ? "bg-white"
                      : "bg-transparent hover:bg-white/70"
                  }`}
                >
                  {isSelected && (
                    <span
                      className="absolute inset-y-0 left-0 w-[2px] bg-[#2563EB]"
                      aria-hidden="true"
                    />
                  )}
                  <div className="flex w-full items-center justify-between gap-3">
                    <span
                      className={`font-mono text-xs uppercase tracking-wider ${
                        isSelected ? "text-[#2563EB]" : "text-neutral-500"
                      }`}
                    >
                      {cap.index} /
                    </span>
                    {cap.badge && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-[#FAFAFA] px-2.5 py-0.5 font-mono text-[11px] text-neutral-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                        {cap.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2.5 text-lg font-medium tracking-[-0.02em] text-[#0A0A0A]">
                    {cap.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                    {cap.shortDesc}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Detailed Spec Sheet */}
          <div
            role="tabpanel"
            className="rounded-xl border border-neutral-200 bg-white p-6 sm:p-8 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 pb-5">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[#2563EB]">
                  Capability {active.index}
                </span>
                <h3 className="mt-1 text-2xl font-medium tracking-[-0.02em] text-[#0A0A0A]">
                  {active.title}
                </h3>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-md border border-neutral-200 bg-[#FAFAFA] px-3.5 py-2 text-xs font-medium text-[#0A0A0A] transition-colors hover:border-neutral-300 hover:bg-neutral-100"
              >
                Scope this track
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </a>
            </div>

            <p className="mt-6 max-w-[60ch] text-sm leading-relaxed text-neutral-600 sm:text-base">
              {active.summary}
            </p>

            {/* Deliverables Grid */}
            <div className="mt-8">
              <div className="font-mono text-xs uppercase tracking-wider text-neutral-500">
                Core Deliverables
              </div>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {active.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#0A0A0A]"
                  >
                    <Check
                      size={16}
                      strokeWidth={1.5}
                      className="mt-0.5 shrink-0 text-[#2563EB]"
                    />
                    <span className="leading-snug text-neutral-700">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack Tags */}
            <div className="mt-8 border-t border-neutral-200 pt-6">
              <div className="font-mono text-xs uppercase tracking-wider text-neutral-500">
                Stack &amp; Tooling
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {active.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-neutral-200 bg-[#FAFAFA] px-2.5 py-1 font-mono text-xs text-neutral-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer Metadata Strip */}
            <div className="mt-8 grid gap-4 border-t border-neutral-200 pt-6 sm:grid-cols-2">
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-neutral-500">
                  Typical Cadence
                </div>
                <div className="mt-1 text-sm font-medium text-[#0A0A0A]">
                  {active.timeline}
                </div>
              </div>
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-neutral-500">
                  Target Outcome
                </div>
                <div className="mt-1 text-sm font-medium text-[#0A0A0A]">
                  {active.outcome}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
