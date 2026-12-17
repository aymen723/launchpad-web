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
import { useTranslation } from "react-i18next";

type DemoTab = "chatbot" | "courier" | "growth";

const weeklyOrders = [32, 38, 35, 48, 54, 51, 66, 72, 69, 84, 91, 100];

export default function Hero() {
  const [activeTab, setActiveTab] = useState<DemoTab>("chatbot");
  const { t } = useTranslation();

  const metrics = t("hero.metrics", { returnObjects: true }) as {
    value: string;
    label: string;
  }[];

  const demoTabs: { id: DemoTab; label: string; meta: string }[] = [
    {
      id: "chatbot",
      label: t("hero.tabs.chatbot.label"),
      meta: t("hero.tabs.chatbot.meta"),
    },
    {
      id: "courier",
      label: t("hero.tabs.courier.label"),
      meta: t("hero.tabs.courier.meta"),
    },
    {
      id: "growth",
      label: t("hero.tabs.growth.label"),
      meta: t("hero.tabs.growth.meta"),
    },
  ];

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:gap-10">
        {/* Start: Asymmetric Editorial Headline & CTAs */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
            <span className="font-mono text-xs uppercase tracking-wider text-neutral-500">
              {t("hero.badge")}
            </span>
          </div>

          <h1 className="mt-6 text-5xl font-medium leading-[1.08] tracking-[-0.04em] text-[#0A0A0A] md:text-7xl">
            {t("hero.headline")}
          </h1>

          <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-neutral-600 md:text-lg">
            {t("hero.subheading")}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md bg-[#0F172A] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
            >
              {t("hero.primaryCta")}
              <ArrowUpRight size={16} strokeWidth={1.5} />
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-md border border-neutral-200 bg-white px-5 py-3 text-sm font-medium text-[#0A0A0A] transition-colors hover:border-neutral-300 hover:bg-neutral-50"
            >
              {t("hero.secondaryCta")}
              <ArrowRight size={16} strokeWidth={1.5} className="rtl:rotate-180" />
            </a>
          </div>

          {/* Operational Proof Strip */}
          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-neutral-200 pt-6">
            {metrics.map((metric) => (
              <div key={metric.label}>
                <dt className="font-mono text-2xl font-medium tracking-tight text-[#0A0A0A]">
                  {metric.value}
                </dt>
                <dd className="mt-1 font-mono text-xs uppercase tracking-wider text-neutral-500">
                  {metric.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* End: Interactive Full-Funnel Product Showcase Frame */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
            {/* Frame Header */}
            <div className="flex items-center justify-between border-b border-neutral-200 bg-[#FAFAFA] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-neutral-300" />
                <span className="h-2 w-2 rounded-full bg-neutral-300" />
                <span className="h-2 w-2 rounded-full bg-neutral-300" />
                <span className="ms-2 font-mono text-xs text-neutral-500">
                  {t("hero.frameHeader")}
                </span>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-xs text-neutral-500">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                {t("hero.frameStatus")}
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
                    className={`relative flex flex-col items-start gap-0.5 border-e border-neutral-200 px-4 py-3 text-start transition-colors last:border-e-0 ${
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
  const { t } = useTranslation();

  return (
    <div className="flex h-full flex-col justify-between space-y-4">
      <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
        <div className="flex items-center gap-2 text-sm font-medium text-[#0A0A0A]">
          <MessageSquare
            size={16}
            strokeWidth={1.5}
            className="text-neutral-500"
          />
          {t("hero.chatbot.title")}
        </div>
        <span className="rounded border border-neutral-200 bg-[#FAFAFA] px-2 py-0.5 font-mono text-[11px] text-[#2563EB]">
          {t("hero.chatbot.replyBadge")}
        </span>
      </div>

      {/* Realistic Conversation Thread */}
      <div className="space-y-3">
        <div className="max-w-[85%] rounded-lg border border-neutral-200 bg-[#FAFAFA] px-3.5 py-2.5 text-xs leading-relaxed text-[#0A0A0A]">
          <div className="mb-1 flex items-center justify-between gap-2 font-mono text-[10px] text-neutral-500">
            <span>{t("hero.chatbot.prospectMeta")}</span>
            <span>23:14</span>
          </div>
          {t("hero.chatbot.prospectMsg")}
        </div>

        <div className="ms-auto max-w-[88%] rounded-lg border border-neutral-200 bg-white px-3.5 py-2.5 text-xs leading-relaxed text-[#0A0A0A]">
          <div className="mb-1 flex items-center justify-between gap-2 font-mono text-[10px] text-[#2563EB]">
            <span>{t("hero.chatbot.aiMeta")}</span>
            <span>23:14 · 3.6s</span>
          </div>
          {t("hero.chatbot.aiMsgBeforePrice")}
          <span className="font-mono font-medium">
            {t("hero.chatbot.aiPrice")}
          </span>
          {t("hero.chatbot.aiMsgMid")}
          <span className="font-mono font-medium">
            {t("hero.chatbot.aiDelivery")}
          </span>
          {t("hero.chatbot.aiMsgAfter")}
        </div>

        <div className="max-w-[80%] rounded-lg border border-neutral-200 bg-[#FAFAFA] px-3.5 py-2.5 text-xs text-[#0A0A0A]">
          {t("hero.chatbot.customerReply")}
        </div>

        {/* Structured Event Trigger */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-neutral-200 bg-[#FAFAFA] px-3 py-2 font-mono text-[11px]">
          <span className="inline-flex items-center gap-1.5 text-[#0A0A0A]">
            <CheckCircle2
              size={14}
              strokeWidth={1.5}
              className="text-[#2563EB]"
            />
            {t("hero.chatbot.orderCreated")}
          </span>
          <span className="text-neutral-500">
            {t("hero.chatbot.orderNext")}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-neutral-200 pt-3 font-mono text-[11px] text-neutral-500">
        <span>{t("hero.chatbot.footerLeft")}</span>
        <span>{t("hero.chatbot.footerRight")}</span>
      </div>
    </div>
  );
}

function CourierMockup() {
  const { t } = useTranslation();

  const kpis = t("hero.courier.kpis", { returnObjects: true }) as {
    label: string;
    value: string;
  }[];
  const rows = t("hero.courier.rows", { returnObjects: true }) as {
    id: string;
    city: string;
    carrier: string;
    status: string;
    highlight: boolean;
    flagged: boolean;
  }[];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-3">
        <div className="flex items-center gap-2 text-sm font-medium text-[#0A0A0A]">
          <PackageCheck
            size={16}
            strokeWidth={1.5}
            className="text-neutral-500"
          />
          {t("hero.courier.title")}
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-neutral-600">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
          Yalidine · ZR Express
        </span>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-3 gap-3">
        {kpis.map((item) => (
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
          <span className="col-span-3">{t("hero.courier.cols.order")}</span>
          <span className="col-span-3">{t("hero.courier.cols.wilaya")}</span>
          <span className="col-span-3">{t("hero.courier.cols.carrier")}</span>
          <span className="col-span-3 text-end">
            {t("hero.courier.cols.status")}
          </span>
        </div>
        <div className="divide-y divide-neutral-200 text-xs">
          {rows.map((row) => (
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
        <span>{t("hero.courier.footerLeft")}</span>
        <span>{t("hero.courier.footerRight")}</span>
      </div>
    </div>
  );
}

function GrowthMockup() {
  const { t } = useTranslation();

  const kpis = t("hero.growth.kpis", { returnObjects: true }) as {
    label: string;
    value: string;
    delta: string;
  }[];
  const channels = t("hero.growth.channels", { returnObjects: true }) as {
    source: string;
    share: string;
    cpa: string;
  }[];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
        <div className="flex items-center gap-2 text-sm font-medium text-[#0A0A0A]">
          <TrendingUp
            size={16}
            strokeWidth={1.5}
            className="text-neutral-500"
          />
          {t("hero.growth.title")}
        </div>
        <span className="font-mono text-xs text-neutral-500">
          {t("hero.growth.cohort")}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {kpis.map((stat) => (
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
        <div className="flex h-24 items-end gap-1.5" dir="ltr" aria-hidden="true">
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
        <div
          dir="ltr"
          className="mt-2 flex justify-between font-mono text-[10px] uppercase tracking-wider text-neutral-400"
        >
          <span>W01</span>
          <span>W04</span>
          <span>W08</span>
          <span>W12</span>
        </div>
      </div>

      {/* Attribution Breakdown */}
      <div className="divide-y divide-neutral-200 rounded-md border border-neutral-200 text-xs">
        {channels.map((item) => (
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
