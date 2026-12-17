"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MessageSquare,
  PackageCheck,
  ShieldAlert,
  TrendingUp,
} from "lucide-react";

type DemoTab = "chatbot" | "courier" | "growth";

const demoTabs: { id: DemoTab; label: string; meta: string }[] = [
  { id: "chatbot", label: "AI Chatbot", meta: "IG / WA · 24/7" },
  { id: "courier", label: "Order & Courier", meta: "COD + API" },
  { id: "growth", label: "Growth Engine", meta: "Ads -> Sales" },
];

const weeklyOrders = [32, 38, 35, 48, 54, 51, 66, 72, 69, 84, 91, 100];

export default function Hero() {
  const [activeTab, setActiveTab] = useState<DemoTab>("chatbot");

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left: Asymmetric Editorial Headline & CTAs */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
            <span className="font-mono text-xs uppercase tracking-wider text-neutral-500">
              Marketing, Production &amp; Automation Studio
            </span>
          </div>

          <h1 className="mt-6 text-5xl font-medium leading-[1.05] tracking-[-0.04em] text-[#0A0A0A] md:text-7xl">
            We bring the customers. Our software handles the sale.
          </h1>

          <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-neutral-600 md:text-lg">
            Insight Pro unites performance marketing and audiovisual production
            with custom software—24/7 AI chat, automated COD confirmation,
            courier API dispatch, and live sales telemetry.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md bg-[#0F172A] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
            >
              Book a Discovery Call
              <ArrowUpRight size={16} strokeWidth={1.5} />
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-md border border-neutral-200 bg-white px-5 py-3 text-sm font-medium text-[#0A0A0A] transition-colors hover:border-neutral-300 hover:bg-neutral-50"
            >
              View Work
              <ArrowRight size={16} strokeWidth={1.5} />
            </a>
          </div>

          {/* Operational Proof Strip */}
          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-neutral-200 pt-6">
            <div>
              <dt className="font-mono text-2xl font-medium tracking-tight text-[#0A0A0A]">
                &lt; 5s
              </dt>
              <dd className="mt-1 font-mono text-xs uppercase tracking-wider text-neutral-500">
                24/7 DM response
              </dd>
            </div>
            <div>
              <dt className="font-mono text-2xl font-medium tracking-tight text-[#0A0A0A]">
                91%
              </dt>
              <dd className="mt-1 font-mono text-xs uppercase tracking-wider text-neutral-500">
                COD confirmation
              </dd>
            </div>
            <div>
              <dt className="font-mono text-2xl font-medium tracking-tight text-[#0A0A0A]">
                58
              </dt>
              <dd className="mt-1 font-mono text-xs uppercase tracking-wider text-neutral-500">
                Wilayas synced
              </dd>
            </div>
          </dl>
        </div>

        {/* Right: Interactive Full-Funnel Product Showcase Frame */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
            {/* Frame Header */}
            <div className="flex items-center justify-between border-b border-neutral-200 bg-[#FAFAFA] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-neutral-300" />
                <span className="h-2 w-2 rounded-full bg-neutral-300" />
                <span className="h-2 w-2 rounded-full bg-neutral-300" />
                <span className="ml-2 font-mono text-xs text-neutral-500">
                  insight-pro / pipeline-demo
                </span>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-xs text-neutral-500">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                e-commerce flow
              </div>
            </div>

            {/* Interactive Tabs */}
            <div
              role="tablist"
              aria-label="Insight Pro pipeline preview"
              className="grid grid-cols-3 border-b border-neutral-200 bg-white"
            >
              {demoTabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative flex flex-col items-start gap-0.5 border-r border-neutral-200 px-4 py-3 text-left transition-colors last:border-r-0 ${
                      isActive
                        ? "bg-[#FAFAFA] text-[#0A0A0A]"
                        : "text-neutral-500 hover:bg-neutral-50 hover:text-[#0A0A0A]"
                    }`}
                  >
                    <span className="text-xs font-medium sm:text-sm">
                      {tab.label}
                    </span>
                    <span className="font-mono text-[11px] text-neutral-500">
                      {tab.meta}
                    </span>
                    {isActive && (
                      <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#2563EB]" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Panel */}
            <div className="min-h-[385px] p-5 sm:p-6">
              {activeTab === "chatbot" && <ChatbotMockup />}
              {activeTab === "courier" && <CourierMockup />}
              {activeTab === "growth" && <GrowthMockup />}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ChatbotMockup() {
  return (
    <div className="flex h-full flex-col justify-between space-y-4">
      <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
        <div className="flex items-center gap-2 text-sm font-medium text-[#0A0A0A]">
          <MessageSquare
            size={16}
            strokeWidth={1.5}
            className="text-neutral-500"
          />
          Instagram &amp; WhatsApp Intake
        </div>
        <span className="rounded border border-neutral-200 bg-[#FAFAFA] px-2 py-0.5 font-mono text-[11px] text-[#2563EB]">
          3.8s avg reply
        </span>
      </div>

      {/* Realistic Conversation Thread */}
      <div className="space-y-3">
        <div className="max-w-[85%] rounded-lg border border-neutral-200 bg-[#FAFAFA] px-3.5 py-2.5 text-xs leading-relaxed text-[#0A0A0A]">
          <div className="mb-1 flex items-center justify-between font-mono text-[10px] text-neutral-500">
            <span>PROSPECT · FROM SPONSORED REEL</span>
            <span>23:14</span>
          </div>
          Salam, chhal prix de la veste beige ? Kayen taille M w livraison
          Oran ?
        </div>

        <div className="ml-auto max-w-[88%] rounded-lg border border-neutral-200 bg-white px-3.5 py-2.5 text-xs leading-relaxed text-[#0A0A0A]">
          <div className="mb-1 flex items-center justify-between font-mono text-[10px] text-[#2563EB]">
            <span>INSIGHT AI · DARIJA / FR</span>
            <span>23:14 · 3.6s</span>
          </div>
          Wa alaykum salam. La veste beige est à{" "}
          <span className="font-mono font-medium">6 800 DA</span>, taille M
          disponible. Livraison Oran :{" "}
          <span className="font-mono font-medium">400 DA</span> (24–48h,
          paiement à la livraison). Envoyez votre nom + numéro pour confirmer.
        </div>

        <div className="max-w-[80%] rounded-lg border border-neutral-200 bg-[#FAFAFA] px-3.5 py-2.5 text-xs text-[#0A0A0A]">
          Amina B. — 0554 18 XX XX — Oran centre, taille M.
        </div>

        {/* Structured Event Trigger */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-neutral-200 bg-[#FAFAFA] px-3 py-2 font-mono text-[11px]">
          <span className="inline-flex items-center gap-1.5 text-[#0A0A0A]">
            <CheckCircle2
              size={14}
              strokeWidth={1.5}
              className="text-[#2563EB]"
            />
            Order #IP-1284 created
          </span>
          <span className="text-neutral-500">
            WhatsApp COD check queued -&gt; Yalidine API
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-neutral-200 pt-3 font-mono text-[11px] text-neutral-500">
        <span>Channels: Instagram · Messenger · WhatsApp</span>
        <span>Darija · French · Arabic</span>
      </div>
    </div>
  );
}

function CourierMockup() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-3">
        <div className="flex items-center gap-2 text-sm font-medium text-[#0A0A0A]">
          <PackageCheck
            size={16}
            strokeWidth={1.5}
            className="text-neutral-500"
          />
          COD Confirmation &amp; Dispatch API
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-neutral-600">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
          Yalidine · ZR Express
        </span>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Orders Today", value: "42" },
          { label: "Confirmed", value: "91%" },
          { label: "Return Rate", value: "6.1%" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-md border border-neutral-200 bg-[#FAFAFA] p-3"
          >
            <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
              {item.label}
            </div>
            <div className="mt-1 font-mono text-lg font-medium text-[#0A0A0A]">
              {item.value}
            </div>
          </div>
        ))}
      </div>

      {/* Live Parcel Sync Table */}
      <div className="overflow-hidden rounded-md border border-neutral-200">
        <div className="grid grid-cols-12 border-b border-neutral-200 bg-[#FAFAFA] px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-neutral-500">
          <span className="col-span-3">Order</span>
          <span className="col-span-3">Wilaya</span>
          <span className="col-span-3">Carrier</span>
          <span className="col-span-3 text-right">Status</span>
        </div>
        <div className="divide-y divide-neutral-200 text-xs">
          {[
            {
              id: "#IP-1284",
              city: "Oran",
              carrier: "Yalidine",
              status: "Parcel created",
              highlight: true,
              flagged: false,
            },
            {
              id: "#IP-1283",
              city: "Alger",
              carrier: "ZR Express",
              status: "Confirmed WA",
              highlight: true,
              flagged: false,
            },
            {
              id: "#IP-1282",
              city: "Sétif",
              carrier: "Yalidine",
              status: "Auto-retry 2h",
              highlight: false,
              flagged: false,
            },
            {
              id: "#IP-1281",
              city: "Blida",
              carrier: "Blocked",
              status: "Risk # filter",
              highlight: false,
              flagged: true,
            },
          ].map((row) => (
            <div
              key={row.id}
              className="grid grid-cols-12 items-center bg-white px-3 py-2.5 font-mono text-[11px]"
            >
              <span className="col-span-3 font-medium text-[#0A0A0A]">
                {row.id}
              </span>
              <span className="col-span-3 text-neutral-600">{row.city}</span>
              <span className="col-span-3 text-neutral-500">{row.carrier}</span>
              <span
                className={`col-span-3 inline-flex items-center justify-end gap-1 ${
                  row.flagged
                    ? "text-neutral-500"
                    : row.highlight
                      ? "text-[#2563EB]"
                      : "text-neutral-600"
                }`}
              >
                {row.flagged && <ShieldAlert size={12} strokeWidth={1.5} />}
                {row.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between pt-1 font-mono text-[11px] text-neutral-500">
        <span>Zero manual carrier data entry</span>
        <span>Auto-blacklist active</span>
      </div>
    </div>
  );
}

function GrowthMockup() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
        <div className="flex items-center gap-2 text-sm font-medium text-[#0A0A0A]">
          <TrendingUp
            size={16}
            strokeWidth={1.5}
            className="text-neutral-500"
          />
          Ad Spend to Confirmed Sales
        </div>
        <span className="font-mono text-xs text-neutral-500">
          12-week cohort
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Confirmed Sales", value: "318", delta: "+140%" },
          { label: "Cost / Sale", value: "420 DA", delta: "-38%" },
          { label: "Delivery Rate", value: "93.9%", delta: "+22pt" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-md border border-neutral-200 bg-[#FAFAFA] p-3"
          >
            <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
              {stat.label}
            </div>
            <div className="mt-1 flex flex-wrap items-baseline gap-1.5">
              <span className="font-mono text-base font-medium text-[#0A0A0A]">
                {stat.value}
              </span>
              <span className="font-mono text-[11px] text-[#2563EB]">
                {stat.delta}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Confirmed Orders Velocity Chart */}
      <div className="rounded-md border border-neutral-200 bg-white p-4">
        <div className="flex h-24 items-end gap-1.5" aria-hidden="true">
          {weeklyOrders.map((height, idx) => (
            <div
              key={idx}
              className={`flex-1 rounded-t-sm ${
                idx === weeklyOrders.length - 1
                  ? "bg-[#2563EB]"
                  : idx >= weeklyOrders.length - 3
                    ? "bg-[#0F172A]"
                    : "bg-neutral-200"
              }`}
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
        <div className="mt-2 flex justify-between font-mono text-[10px] uppercase tracking-wider text-neutral-400">
          <span>W01</span>
          <span>W04</span>
          <span>W08</span>
          <span>W12</span>
        </div>
      </div>

      {/* Attribution Breakdown */}
      <div className="divide-y divide-neutral-200 rounded-md border border-neutral-200 text-xs">
        {[
          { source: "Sponsored Reels (In-House Shoot)", share: "52%", cpa: "390 DA" },
          { source: "Meta Conversion Campaigns", share: "34%", cpa: "460 DA" },
          { source: "WhatsApp CRM Retargeting", share: "14%", cpa: "120 DA" },
        ].map((item) => (
          <div
            key={item.source}
            className="flex items-center justify-between gap-2 px-3 py-2"
          >
            <span className="truncate text-[#0A0A0A]">{item.source}</span>
            <div className="flex shrink-0 items-center gap-4 font-mono">
              <span className="text-neutral-500">{item.share}</span>
              <span className="font-medium text-[#0A0A0A]">{item.cpa}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
