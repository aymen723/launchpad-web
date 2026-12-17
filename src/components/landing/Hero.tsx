"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  GitBranch,
  Globe,
  Smartphone,
  TrendingUp,
} from "lucide-react";

type ShowcaseTab = "app" | "web" | "growth";

const tabs: { id: ShowcaseTab; label: string; tag: string }[] = [
  { id: "app", label: "App Build", tag: "iOS / Android" },
  { id: "web", label: "Web Platform", tag: "SaaS / API" },
  { id: "growth", label: "Growth Engine", tag: "Acquisition" },
];

const growthBars = [28, 34, 31, 45, 52, 48, 61, 68, 64, 79, 86, 94];

export default function Hero() {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("app");

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left: Editorial Copy & CTAs */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
            <span className="font-mono text-xs uppercase tracking-wider text-neutral-500">
              Engineering &amp; Growth Studio
            </span>
          </div>

          <h1 className="mt-6 text-5xl font-medium leading-[1.05] tracking-[-0.04em] text-[#0A0A0A] md:text-7xl">
            Software built to ship. Growth built to compound.
          </h1>

          <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-neutral-600 md:text-lg">
            Insight Pro partners with ambitious teams to architect custom
            software, web and mobile apps, and measurable acquisition systems
            under one technical roof.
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

          {/* Factual Engineering Metrics */}
          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-neutral-200 pt-6">
            <div>
              <dt className="font-mono text-2xl font-medium tracking-tight text-[#0A0A0A]">
                4 wks
              </dt>
              <dd className="mt-1 font-mono text-xs uppercase tracking-wider text-neutral-500">
                Median MVP ship
              </dd>
            </div>
            <div>
              <dt className="font-mono text-2xl font-medium tracking-tight text-[#0A0A0A]">
                99.98%
              </dt>
              <dd className="mt-1 font-mono text-xs uppercase tracking-wider text-neutral-500">
                Prod reliability
              </dd>
            </div>
            <div>
              <dt className="font-mono text-2xl font-medium tracking-tight text-[#0A0A0A]">
                +140%
              </dt>
              <dd className="mt-1 font-mono text-xs uppercase tracking-wider text-neutral-500">
                Top funnel lift
              </dd>
            </div>
          </dl>
        </div>

        {/* Right: Interactive Studio Showcase Frame */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
            {/* Frame Top Bar */}
            <div className="flex items-center justify-between border-b border-neutral-200 bg-[#FAFAFA] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-neutral-300" />
                <span className="h-2 w-2 rounded-full bg-neutral-300" />
                <span className="h-2 w-2 rounded-full bg-neutral-300" />
                <span className="ml-2 font-mono text-xs text-neutral-500">
                  insight-pro / preview
                </span>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-xs text-neutral-500">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                live-spec
              </div>
            </div>

            {/* Tab Bar */}
            <div
              role="tablist"
              aria-label="Studio capability previews"
              className="grid grid-cols-3 border-b border-neutral-200 bg-white"
            >
              {tabs.map((tab) => {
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
                      {tab.tag}
                    </span>
                    {isActive && (
                      <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#2563EB]" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Panel Content */}
            <div className="min-h-[370px] p-5 sm:p-6">
              {activeTab === "app" && <AppBuildMockup />}
              {activeTab === "web" && <WebPlatformMockup />}
              {activeTab === "growth" && <GrowthEngineMockup />}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AppBuildMockup() {
  return (
    <div className="grid gap-5 sm:grid-cols-[190px_1fr]">
      {/* Mobile Device Frame */}
      <div className="mx-auto w-full max-w-[200px] rounded-2xl border border-neutral-200 bg-[#FAFAFA] p-3">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-neutral-300" />
        <div className="flex items-center justify-between text-[11px] text-neutral-500">
          <span className="font-mono">09:41</span>
          <Smartphone size={14} strokeWidth={1.5} className="text-neutral-400" />
        </div>
        <div className="mt-3 rounded-lg border border-neutral-200 bg-white p-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
            Active Routes
          </div>
          <div className="mt-1 font-mono text-xl font-medium text-[#0A0A0A]">
            148
          </div>
          <div className="mt-1 flex items-center gap-1 text-[11px] text-[#2563EB]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
            On-time 98.4%
          </div>
        </div>

        <div className="mt-2.5 space-y-2">
          {[
            { id: "#4821", zone: "North Hub", status: "Dispatched" },
            { id: "#4822", zone: "Central", status: "Delivered" },
            { id: "#4823", zone: "West Dock", status: "In Transit" },
          ].map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-md border border-neutral-200 bg-white px-2.5 py-2"
            >
              <div>
                <div className="font-mono text-[11px] font-medium text-[#0A0A0A]">
                  {item.id}
                </div>
                <div className="text-[10px] text-neutral-500">{item.zone}</div>
              </div>
              <span className="font-mono text-[10px] text-neutral-600">
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Release Telemetry Panel */}
      <div className="flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
            <div className="flex items-center gap-2 text-sm font-medium text-[#0A0A0A]">
              <GitBranch size={16} strokeWidth={1.5} className="text-neutral-500" />
              Release Pipeline
            </div>
            <span className="rounded border border-neutral-200 bg-[#FAFAFA] px-2 py-0.5 font-mono text-[11px] text-neutral-600">
              v2.4.1
            </span>
          </div>

          <div className="mt-4 space-y-2.5">
            {[
              { label: "iOS App Store Build", meta: "Signed · 14.2 MB", ok: true },
              { label: "Android AAB Bundle", meta: "Signed · 11.8 MB", ok: true },
              { label: "Offline Sync Queue", meta: "SQLite + Delta API", ok: true },
              { label: "Push Notification SLA", meta: "p95 220ms", ok: true },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between rounded-md border border-neutral-200 bg-[#FAFAFA] px-3 py-2.5"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2
                    size={16}
                    strokeWidth={1.5}
                    className="shrink-0 text-[#2563EB]"
                  />
                  <span className="text-xs font-medium text-[#0A0A0A]">
                    {row.label}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-neutral-500">
                  {row.meta}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 border-t border-neutral-200 pt-4">
          <div className="rounded-md border border-neutral-200 p-3">
            <div className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
              Crash-free
            </div>
            <div className="mt-1 font-mono text-lg font-medium text-[#0A0A0A]">
              99.94%
            </div>
          </div>
          <div className="rounded-md border border-neutral-200 p-3">
            <div className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
              Cold start
            </div>
            <div className="mt-1 font-mono text-lg font-medium text-[#0A0A0A]">
              310ms
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function WebPlatformMockup() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-3">
        <div className="flex items-center gap-2 text-sm font-medium text-[#0A0A0A]">
          <Globe size={16} strokeWidth={1.5} className="text-neutral-500" />
          Multi-Tenant Core API
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-neutral-600">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
          us-east-1 · healthy
        </span>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Throughput", value: "18.4k/m" },
          { label: "p95 Latency", value: "34ms" },
          { label: "Error Rate", value: "0.01%" },
        ].map((metric) => (
          <div
            key={metric.label}
            className="rounded-md border border-neutral-200 bg-[#FAFAFA] p-3"
          >
            <div className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
              {metric.label}
            </div>
            <div className="mt-1 font-mono text-lg font-medium text-[#0A0A0A]">
              {metric.value}
            </div>
          </div>
        ))}
      </div>

      {/* Deployment & Endpoint Table */}
      <div className="overflow-hidden rounded-md border border-neutral-200">
        <div className="grid grid-cols-12 border-b border-neutral-200 bg-[#FAFAFA] px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-neutral-500">
          <span className="col-span-5">Endpoint</span>
          <span className="col-span-3">Method</span>
          <span className="col-span-2 text-right">p95</span>
          <span className="col-span-2 text-right">Status</span>
        </div>
        <div className="divide-y divide-neutral-200 text-xs">
          {[
            { path: "/v1/workspaces/sync", method: "POST", p95: "28ms", code: "200" },
            { path: "/v1/billing/webhooks", method: "POST", p95: "19ms", code: "200" },
            { path: "/v1/analytics/rollup", method: "GET", p95: "41ms", code: "200" },
            { path: "/v1/auth/sessions", method: "GET", p95: "12ms", code: "200" },
          ].map((ep) => (
            <div
              key={ep.path}
              className="grid grid-cols-12 items-center bg-white px-3 py-2.5 font-mono"
            >
              <span className="col-span-5 truncate text-[#0A0A0A]">
                {ep.path}
              </span>
              <span className="col-span-3 text-neutral-500">{ep.method}</span>
              <span className="col-span-2 text-right text-neutral-600">
                {ep.p95}
              </span>
              <span className="col-span-2 text-right text-[#2563EB]">
                {ep.code}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between pt-1 font-mono text-[11px] text-neutral-500">
        <span>Stack: Next.js · TypeScript · Postgres · Redis</span>
        <span>Zero-downtime deploy</span>
      </div>
    </div>
  );
}

function GrowthEngineMockup() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
        <div className="flex items-center gap-2 text-sm font-medium text-[#0A0A0A]">
          <TrendingUp size={16} strokeWidth={1.5} className="text-neutral-500" />
          Attribution &amp; Pipeline
        </div>
        <span className="font-mono text-xs text-neutral-500">Last 12 weeks</span>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Qualified Leads", value: "1,284", delta: "+140%" },
          { label: "Blended CAC", value: "$42", delta: "-38%" },
          { label: "LP Conversion", value: "6.8%", delta: "+2.4pt" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-md border border-neutral-200 bg-[#FAFAFA] p-3"
          >
            <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
              {stat.label}
            </div>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="font-mono text-base font-medium text-[#0A0A0A] sm:text-lg">
                {stat.value}
              </span>
              <span className="font-mono text-[11px] text-[#2563EB]">
                {stat.delta}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Bar Chart */}
      <div className="rounded-md border border-neutral-200 bg-white p-4">
        <div className="flex h-24 items-end gap-1.5" aria-hidden="true">
          {growthBars.map((height, idx) => (
            <div
              key={idx}
              className={`flex-1 rounded-t-sm transition-colors ${
                idx === growthBars.length - 1
                  ? "bg-[#2563EB]"
                  : idx >= growthBars.length - 3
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

      {/* Channel Attribution */}
      <div className="divide-y divide-neutral-200 rounded-md border border-neutral-200 text-xs">
        {[
          { channel: "Search & High-Intent", share: "48%", roas: "4.2x" },
          { channel: "Conversion Funnels", share: "31%", roas: "3.6x" },
          { channel: "Lifecycle Automation", share: "21%", roas: "5.8x" },
        ].map((c) => (
          <div
            key={c.channel}
            className="flex items-center justify-between px-3 py-2"
          >
            <span className="text-[#0A0A0A]">{c.channel}</span>
            <div className="flex items-center gap-4 font-mono">
              <span className="text-neutral-500">{c.share}</span>
              <span className="font-medium text-[#0A0A0A]">{c.roas}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
