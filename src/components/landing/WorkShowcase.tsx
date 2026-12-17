"use client";

import {
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { useTranslation } from "react-i18next";

export default function WorkShowcase() {
  const { t } = useTranslation();

  const c1Metrics = t("work.case1.metrics", { returnObjects: true }) as {
    value: string;
    label: string;
  }[];
  const c1Tags = t("work.case1.tags", { returnObjects: true }) as string[];
  const c1Rows = t("work.case1.rows", { returnObjects: true }) as {
    id: string;
    customer: string;
    amount: string;
    state: string;
    active: boolean;
  }[];

  const c2Metrics = t("work.case2.metrics", { returnObjects: true }) as {
    value: string;
    label: string;
  }[];
  const c2Tags = t("work.case2.tags", { returnObjects: true }) as string[];
  const c2Kpis = t("work.case2.kpis", { returnObjects: true }) as {
    label: string;
    value: string;
    delta: string;
  }[];
  const c2Rows = t("work.case2.rows", { returnObjects: true }) as {
    time: string;
    slot: string;
    auto: string;
    confirmed: boolean;
  }[];

  const c3Metrics = t("work.case3.metrics", { returnObjects: true }) as {
    value: string;
    label: string;
  }[];
  const c3Tags = t("work.case3.tags", { returnObjects: true }) as string[];
  const c3Rows = t("work.case3.rows", { returnObjects: true }) as {
    org: string;
    stock: string;
    vol: string;
    state: string;
  }[];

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
              {t("work.index")}
            </div>
            <h2 className="mt-4 text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-[#0A0A0A] md:text-5xl">
              {t("work.heading")}
            </h2>
          </div>
          <p className="max-w-[44ch] text-sm leading-relaxed text-neutral-600">
            {t("work.subheading")}
          </p>
        </div>

        {/* Alternating Editorial Rows */}
        <div className="mt-16 divide-y divide-neutral-200 border-t border-neutral-200">
          {/* Row 01: E-Commerce & Fashion */}
          <article className="grid items-center gap-10 py-16 lg:grid-cols-12 lg:gap-14 lg:py-20">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-neutral-500">
                <span>{t("work.case1.kicker")}</span>
                <span>·</span>
                <span>{t("work.case1.sector")}</span>
              </div>
              <h3 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-[#0A0A0A] sm:text-3xl">
                {t("work.case1.title")}
              </h3>
              <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-neutral-600 sm:text-base">
                {t("work.case1.desc")}
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-neutral-200 pt-6">
                {c1Metrics.map((m) => (
                  <div key={m.label}>
                    <dt className="font-mono text-2xl font-medium text-[#0A0A0A]">
                      {m.value}
                    </dt>
                    <dd className="mt-1 font-mono text-xs uppercase tracking-wider text-neutral-500">
                      {m.label}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex flex-wrap gap-2">
                {c1Tags.map((tag) => (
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
                    {t("work.case1.frameStatus")}
                  </span>
                </div>
                <div className="grid gap-5 p-5 sm:grid-cols-[1.25fr_0.75fr] sm:p-6">
                  <div className="space-y-2.5">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                      {t("work.case1.queueTitle")}
                    </div>
                    {c1Rows.map((order) => (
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
                        <span>{t("work.case1.botLabel")}</span>
                        <span>24/7</span>
                      </div>
                      <div className="mt-3 rounded-md border border-neutral-200 bg-white p-3">
                        <div className="text-xs font-medium text-[#0A0A0A]">
                          {t("work.case1.verifiedTitle")}
                        </div>
                        <div className="mt-1 font-mono text-[11px] text-neutral-500">
                          {t("work.case1.verifiedReply")}
                        </div>
                        <div className="mt-3 flex items-center justify-between border-t border-neutral-200 pt-2.5 font-mono text-[11px]">
                          <span className="text-neutral-500">
                            {t("work.case1.parcelLabel")}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[#2563EB]">
                            <CheckCircle2 size={14} strokeWidth={1.5} />
                            YAL-9482
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 border-t border-neutral-200 pt-3">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                        {t("work.case1.rateLabel")}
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

          {/* Row 02: Beauty & Aesthetics */}
          <article className="grid items-center gap-10 py-16 lg:grid-cols-12 lg:gap-14 lg:py-20">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
                <div className="flex items-center justify-between border-b border-neutral-200 bg-[#FAFAFA] px-4 py-2.5 font-mono text-xs text-neutral-500">
                  <span className="inline-flex items-center gap-2">
                    <CalendarCheck size={14} strokeWidth={1.5} />
                    noor-clinic / booking-engine
                  </span>
                  <span>{t("work.case2.frameStatus")}</span>
                </div>
                <div className="p-5 sm:p-6">
                  <div className="grid grid-cols-3 gap-3">
                    {c2Kpis.map((kpi) => (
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
                      <span className="col-span-2">
                        {t("work.case2.cols.time")}
                      </span>
                      <span className="col-span-5">
                        {t("work.case2.cols.slot")}
                      </span>
                      <span className="col-span-5 text-end">
                        {t("work.case2.cols.auto")}
                      </span>
                    </div>
                    <div className="divide-y divide-neutral-200 text-xs">
                      {c2Rows.map((row) => (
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
                            className={`col-span-5 text-end font-mono text-[11px] ${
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
                <span>{t("work.case2.kicker")}</span>
                <span>·</span>
                <span>{t("work.case2.sector")}</span>
              </div>
              <h3 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-[#0A0A0A] sm:text-3xl">
                {t("work.case2.title")}
              </h3>
              <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-neutral-600 sm:text-base">
                {t("work.case2.desc")}
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-neutral-200 pt-6">
                {c2Metrics.map((m) => (
                  <div key={m.label}>
                    <dt className="font-mono text-2xl font-medium text-[#0A0A0A]">
                      {m.value}
                    </dt>
                    <dd className="mt-1 font-mono text-xs uppercase tracking-wider text-neutral-500">
                      {m.label}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex flex-wrap gap-2">
                {c2Tags.map((tag) => (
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

          {/* Row 03: Custom B2B Software */}
          <article className="grid items-center gap-10 py-16 lg:grid-cols-12 lg:gap-14 lg:py-20">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-neutral-500">
                <span>{t("work.case3.kicker")}</span>
                <span>·</span>
                <span>{t("work.case3.sector")}</span>
              </div>
              <h3 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-[#0A0A0A] sm:text-3xl">
                {t("work.case3.title")}
              </h3>
              <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-neutral-600 sm:text-base">
                {t("work.case3.desc")}
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-neutral-200 pt-6">
                {c3Metrics.map((m) => (
                  <div key={m.label}>
                    <dt className="font-mono text-2xl font-medium text-[#0A0A0A]">
                      {m.value}
                    </dt>
                    <dd className="mt-1 font-mono text-xs uppercase tracking-wider text-neutral-500">
                      {m.label}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex flex-wrap gap-2">
                {c3Tags.map((tag) => (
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
                    {t("work.case3.frameStatus")}
                  </span>
                </div>
                <div className="p-5 sm:p-6">
                  <div className="overflow-hidden rounded-md border border-neutral-200">
                    <div className="grid grid-cols-12 border-b border-neutral-200 bg-[#FAFAFA] px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                      <span className="col-span-4">
                        {t("work.case3.cols.account")}
                      </span>
                      <span className="col-span-3">
                        {t("work.case3.cols.stock")}
                      </span>
                      <span className="col-span-3 text-end">
                        {t("work.case3.cols.vol")}
                      </span>
                      <span className="col-span-2 text-end">
                        {t("work.case3.cols.status")}
                      </span>
                    </div>
                    <div className="divide-y divide-neutral-200 text-xs">
                      {c3Rows.map((row) => (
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
                          <span className="col-span-3 text-end font-mono text-[#0A0A0A]">
                            {row.vol}
                          </span>
                          <span className="col-span-2 text-end font-mono text-[#2563EB]">
                            {row.state}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-neutral-500">
                    <span>{t("work.case3.footerNote")}</span>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1 text-[#0A0A0A] hover:text-[#2563EB]"
                    >
                      {t("work.case3.footerCta")}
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
