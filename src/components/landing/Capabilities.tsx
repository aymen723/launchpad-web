"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";

type CapabilityId = "automation" | "growth" | "platform";
type OfferMode = "monthly" | "standalone";

interface Capability {
  index: string;
  id: CapabilityId;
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
    id: "automation",
    title: "Custom Software, Web & AI Automation",
    shortDesc:
      "24/7 multilingual AI chat, COD confirmation, courier APIs, and bespoke web/mobile software.",
    summary:
      "We eliminate manual DM handling, fake orders, and carrier data entry. Every system is built on reusable, production-tested modules—and scales into custom web and mobile software tailored to your operations.",
    deliverables: [
      "24/7 AI Chatbot for Instagram, Messenger & WhatsApp (Darija, FR, AR)",
      "Automated WhatsApp/SMS COD order confirmation & risk-number blacklist",
      "Direct courier API dispatch & tracking (Yalidine, ZR Express)",
      "Online appointment booking with automated WhatsApp reminders",
      "Custom CRM, lead follow-up, and live sales/CPA dashboards",
      "Bespoke web platforms, e-commerce stores, and mobile apps",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "n8n",
      "WhatsApp Cloud API",
      "Meta Graph API",
      "Supabase / PostgreSQL",
      "Claude",
    ],
    timeline: "1–4 weeks to production",
    outcome: "Faster replies, fewer returns, zero manual entry",
  },
  {
    index: "02",
    id: "growth",
    title: "Growth Marketing, Ads & Production",
    shortDesc:
      "Commercial photo/video production, Reels creatives, and paid acquisition tied to confirmed sales.",
    summary:
      "We produce the creative assets that earn attention and run paid campaigns measured by confirmed orders and cost per sale—never vanity likes or reach.",
    deliverables: [
      "Product, fashion, real estate, and brand photography",
      "Commercial spots, Reels, and TikTok performance videos",
      "Paid media management across Meta, TikTok, and Google",
      "Brand identity, logos, packaging, and print/digital catalogs",
      "Conversion-focused landing pages and COD e-commerce funnels",
      "Monthly performance audits on CPA, confirmation, and return rates",
    ],
    stack: [
      "Meta Ads",
      "TikTok Ads",
      "Google Ads",
      "Server-Side Tracking",
      "Editorial Production",
      "CRO",
    ],
    timeline: "7–10 days to first campaign launch",
    outcome: "Qualified pipeline measured by confirmed sales",
  },
  {
    index: "03",
    id: "platform",
    title: "Packs, Retainers & Upcoming SaaS",
    shortDesc:
      "Transparent monthly packs, standalone automation modules, and early access to the Insight Pro platform.",
    badge: "SaaS Beta",
    summary:
      "Every automation we deploy for partners powers the upcoming Insight Pro SaaS platform—unifying AI inbox, COD verification, courier sync, and live sales telemetry in one workspace. Start with a combined pack or standalone automation today.",
    deliverables: [
      "Combined Marketing + Automation monthly retainers (3-month minimum)",
      "Standalone automation setups for teams with existing marketing",
      "Recurring technical maintenance, hosting, and API monitoring",
      "Fixed-scope written specs for custom software (50% start / 50% delivery)",
      "Priority onboarding to the Insight Pro SaaS workspace",
      "Dedicated weekly performance and reliability reviews",
    ],
    stack: [
      "Insight Pro Core",
      "Unified Inbox",
      "COD Engine",
      "Carrier Sync",
      "Live Telemetry",
    ],
    timeline: "Transparent fixed pricing",
    outcome: "Predictable unit economics & platform readiness",
  },
];

const monthlyPacks = [
  {
    code: "PACK 01",
    name: "Starter — Digital Presence",
    price: "45 000 DA",
    cadence: "/ month",
    highlight: false,
    scope:
      "8 posts, 4 Reels, 12 stories, page management + automated FAQ replies.",
  },
  {
    code: "PACK 02 · MOST CHOSEN",
    name: "Business — Growth & AI",
    price: "75 000 DA",
    cadence: "/ month",
    highlight: true,
    scope:
      "12 posts, 6 Reels, monthly shoot, ad management + 24/7 AI order chatbot & monthly report.",
  },
  {
    code: "PACK 03",
    name: "Premium — Full Performance",
    price: "120 000 DA",
    cadence: "/ month",
    highlight: false,
    scope:
      "16 posts, 8 Reels, photo/video shoot, paid ads + AI chatbot, COD confirmation & live sales dashboard.",
  },
];

const standaloneOffers = [
  {
    code: "AUTO 01",
    name: "Response — AI Chatbot",
    price: "60 000 DA",
    cadence: "setup + 12 000 DA / mo",
    highlight: false,
    scope:
      "Instagram, Messenger & WhatsApp bot in Darija/FR/AR for pricing, stock, delivery, and order capture.",
  },
  {
    code: "AUTO 02 · E-COMMERCE",
    name: "Orders — Full COD Pipeline",
    price: "120 000 DA",
    cadence: "setup + 20 000 DA / mo",
    highlight: true,
    scope:
      "AI chatbot + WhatsApp/SMS confirmation, Yalidine/ZR Express API dispatch, return tracking & dashboard.",
  },
  {
    code: "AUTO 03",
    name: "Custom — Bespoke Software",
    price: "From 200 000 DA",
    cadence: "fixed quote + maintenance",
    highlight: false,
    scope:
      "Free diagnostic, custom CRM, inventory, scheduling, or billing web/mobile app + team training.",
  },
];

const comparisonRows = [
  {
    dimension: "Content & Paid Media",
    traditional: "Yes",
    insight: "Yes — tied to conversion",
  },
  {
    dimension: "DM & Inquiry Response",
    traditional: "Manual or delayed",
    insight: "24/7 AI Chatbot (< 5s, Darija/FR/AR)",
  },
  {
    dimension: "Order, Courier & CRM Flow",
    traditional: "Not included",
    insight: "Automated COD check, courier API & CRM",
  },
  {
    dimension: "Performance Reporting",
    traditional: "Likes & reach",
    insight: "Confirmed orders, returns & cost per sale",
  },
  {
    dimension: "Custom Software & Apps",
    traditional: "Not offered",
    insight: "Engineered in-house on modern stack",
  },
];

export default function Capabilities() {
  const [selectedId, setSelectedId] = useState<CapabilityId>("automation");
  const [offerMode, setOfferMode] = useState<OfferMode>("monthly");

  const active =
    capabilities.find((item) => item.id === selectedId) ?? capabilities[0];
  const displayedOffers =
    offerMode === "monthly" ? monthlyPacks : standaloneOffers;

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
            Five studio disciplines, unified into one revenue pipeline.
          </h2>
          <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-neutral-600">
            Traditional agencies stop at posting content and boosting ads. Every
            lead generated by Insight Pro is captured, answered, confirmed, and
            tracked automatically by our software.
          </p>
        </div>

        {/* Asymmetric 2-Column Interactive Spec Layout */}
        <div className="mt-14 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Vertical Hairline Selector */}
          <div
            role="tablist"
            aria-label="Insight Pro capabilities"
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
                  className={`relative flex w-full flex-col items-start px-5 py-6 text-left transition-colors ${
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

          {/* Right: Active Capability Spec Sheet */}
          <div
            role="tabpanel"
            className="rounded-xl border border-neutral-200 bg-white p-6 sm:p-8 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 pb-5">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[#2563EB]">
                  Track {active.index}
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

            {/* Conditional Transparent Pricing Matrix for Track 03 */}
            {active.id === "platform" ? (
              <div className="mt-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-neutral-500">
                    Launch Offer Structure
                  </span>
                  <div className="inline-flex rounded-md border border-neutral-200 bg-[#FAFAFA] p-0.5 font-mono text-xs">
                    <button
                      type="button"
                      onClick={() => setOfferMode("monthly")}
                      className={`rounded px-3 py-1 transition-colors ${
                        offerMode === "monthly"
                          ? "bg-white font-medium text-[#2563EB] shadow-2xs"
                          : "text-neutral-500 hover:text-[#0A0A0A]"
                      }`}
                    >
                      Monthly Packs
                    </button>
                    <button
                      type="button"
                      onClick={() => setOfferMode("standalone")}
                      className={`rounded px-3 py-1 transition-colors ${
                        offerMode === "standalone"
                          ? "bg-white font-medium text-[#2563EB] shadow-2xs"
                          : "text-neutral-500 hover:text-[#0A0A0A]"
                      }`}
                    >
                      Automation Only
                    </button>
                  </div>
                </div>

                <div className="mt-4 divide-y divide-neutral-200 rounded-lg border border-neutral-200">
                  {displayedOffers.map((offer) => (
                    <div
                      key={offer.code}
                      className={`flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center ${
                        offer.highlight ? "bg-[#FAFAFA]" : "bg-white"
                      }`}
                    >
                      <div className="max-w-md">
                        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
                          <span
                            className={
                              offer.highlight
                                ? "text-[#2563EB]"
                                : "text-neutral-500"
                            }
                          >
                            {offer.code}
                          </span>
                        </div>
                        <div className="mt-1 text-sm font-medium text-[#0A0A0A]">
                          {offer.name}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                          {offer.scope}
                        </p>
                      </div>
                      <div className="shrink-0 sm:text-right">
                        <div className="font-mono text-base font-medium text-[#0A0A0A]">
                          {offer.price}
                        </div>
                        <div className="font-mono text-[11px] text-neutral-500">
                          {offer.cadence}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-3 font-mono text-[11px] text-neutral-500">
                  Ad spend paid directly to Meta/TikTok/Google · 3-month minimum
                  on monthly packs.
                </p>
              </div>
            ) : (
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
            )}

            {/* Stack Tags */}
            <div className="mt-8 border-t border-neutral-200 pt-6">
              <div className="font-mono text-xs uppercase tracking-wider text-neutral-500">
                Technical Stack &amp; Modules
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

            {/* Cadence / Outcome Strip */}
            <div className="mt-8 grid gap-4 border-t border-neutral-200 pt-6 sm:grid-cols-2">
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-neutral-500">
                  Delivery Cadence
                </div>
                <div className="mt-1 text-sm font-medium text-[#0A0A0A]">
                  {active.timeline}
                </div>
              </div>
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-neutral-500">
                  Measured Outcome
                </div>
                <div className="mt-1 text-sm font-medium text-[#0A0A0A]">
                  {active.outcome}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Hairline Differentiation Matrix */}
        <div className="mt-16 overflow-hidden rounded-xl border border-neutral-200 bg-white">
          <div className="grid grid-cols-12 border-b border-neutral-200 bg-[#FAFAFA] px-5 py-3 font-mono text-xs uppercase tracking-wider text-neutral-500">
            <span className="col-span-4">Operating Layer</span>
            <span className="col-span-4">Traditional Agencies</span>
            <span className="col-span-4 text-[#0A0A0A]">Insight Pro</span>
          </div>
          <div className="divide-y divide-neutral-200 text-sm">
            {comparisonRows.map((row) => (
              <div
                key={row.dimension}
                className="grid grid-cols-12 items-center gap-3 px-5 py-3.5"
              >
                <span className="col-span-4 font-medium text-[#0A0A0A]">
                  {row.dimension}
                </span>
                <span className="col-span-4 text-neutral-500">
                  {row.traditional}
                </span>
                <span className="col-span-4 font-medium text-[#0A0A0A]">
                  {row.insight}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
