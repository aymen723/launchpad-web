"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { useTranslation } from "react-i18next";

type CapabilityId = "automation" | "growth" | "platform";
type OfferMode = "monthly" | "standalone";

interface CapabilityItem {
  index: string;
  id: CapabilityId;
  title: string;
  shortDesc: string;
  badge: string;
  summary: string;
  deliverables: string[];
  stack: string[];
  timeline: string;
  outcome: string;
}

interface OfferItem {
  code: string;
  name: string;
  price: string;
  cadence: string;
  highlight: boolean;
  scope: string;
}

interface MatrixRow {
  dimension: string;
  traditional: string;
  insight: string;
}

export default function Capabilities() {
  const [selectedId, setSelectedId] = useState<CapabilityId>("automation");
  const [offerMode, setOfferMode] = useState<OfferMode>("monthly");
  const { t } = useTranslation();

  const capabilities = t("capabilities.items", {
    returnObjects: true,
  }) as CapabilityItem[];
  const monthlyPacks = t("capabilities.monthlyPacks", {
    returnObjects: true,
  }) as OfferItem[];
  const standaloneOffers = t("capabilities.standaloneOffers", {
    returnObjects: true,
  }) as OfferItem[];
  const comparisonRows = t("capabilities.matrix.rows", {
    returnObjects: true,
  }) as MatrixRow[];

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
            {t("capabilities.index")}
          </div>
          <h2 className="mt-4 text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-[#0A0A0A] md:text-5xl">
            {t("capabilities.heading")}
          </h2>
          <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-neutral-600">
            {t("capabilities.subheading")}
          </p>
        </div>

        {/* Asymmetric 2-Column Interactive Spec Layout */}
        <div className="mt-14 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Start: Vertical Hairline Selector */}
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
                  className={`group relative flex w-full flex-col items-start px-5 py-6 text-start transition-colors ${
                    isSelected
                      ? "bg-white"
                      : "bg-transparent hover:bg-white/70"
                  }`}
                >
                  {isSelected && (
                    <span
                      className="absolute inset-y-0 start-0 w-[2px] bg-[#2563EB]"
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

          {/* End: Active Capability Spec Sheet */}
          <div
            role="tabpanel"
            className="rounded-xl border border-neutral-200 bg-white p-6 sm:p-8 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 pb-5">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[#2563EB]">
                  {t("capabilities.trackPrefix")} {active.index}
                </span>
                <h3 className="mt-1 text-2xl font-medium tracking-[-0.02em] text-[#0A0A0A]">
                  {active.title}
                </h3>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-md border border-neutral-200 bg-[#FAFAFA] px-3.5 py-2 text-xs font-medium text-[#0A0A0A] transition-colors hover:border-neutral-300 hover:bg-neutral-100"
              >
                {t("capabilities.scopeCta")}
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
                    {t("capabilities.offerTitle")}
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
                      {t("capabilities.monthlyToggle")}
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
                      {t("capabilities.standaloneToggle")}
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
                      <div className="shrink-0 sm:text-end">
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
                  {t("capabilities.offerNote")}
                </p>
              </div>
            ) : (
              <div className="mt-8">
                <div className="font-mono text-xs uppercase tracking-wider text-neutral-500">
                  {t("capabilities.deliverablesLabel")}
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
                {t("capabilities.stackLabel")}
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
                  {t("capabilities.cadenceLabel")}
                </div>
                <div className="mt-1 text-sm font-medium text-[#0A0A0A]">
                  {active.timeline}
                </div>
              </div>
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-neutral-500">
                  {t("capabilities.outcomeLabel")}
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
            <span className="col-span-4">{t("capabilities.matrix.col1")}</span>
            <span className="col-span-4">{t("capabilities.matrix.col2")}</span>
            <span className="col-span-4 text-[#0A0A0A]">
              {t("capabilities.matrix.col3")}
            </span>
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
