"use client";

import { useTranslation } from "react-i18next";

interface StepItem {
  index: string;
  title: string;
  duration: string;
  description: string;
  output: string;
}

export default function Process() {
  const { t } = useTranslation();
  const steps = t("process.steps", { returnObjects: true }) as StepItem[];

  return (
    <section
      id="process"
      className="scroll-mt-16 border-t border-neutral-200 bg-white py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="font-mono text-xs uppercase tracking-wider text-neutral-500">
            {t("process.index")}
          </div>
          <h2 className="mt-4 text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-[#0A0A0A] md:text-5xl">
            {t("process.heading")}
          </h2>
          <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-neutral-600">
            {t("process.subheading")}
          </p>
        </div>

        {/* Horizontal 4-Step Hairline Timeline */}
        <ol className="mt-16 grid grid-cols-1 border-t border-neutral-200 md:grid-cols-4">
          {steps.map((step, idx) => (
            <li
              key={step.index}
              className={`relative pt-8 pb-8 md:pe-8 md:pb-0 ${
                idx !== 0
                  ? "border-t border-neutral-200 md:border-t-0 md:border-s md:ps-8"
                  : ""
              }`}
            >
              {/* Timeline Hairline Node */}
              <span
                aria-hidden="true"
                className={`absolute -top-[5px] start-0 hidden h-2.5 w-2.5 rounded-full border md:block ${
                  idx === 0
                    ? "border-[#2563EB] bg-[#2563EB]"
                    : "border-neutral-300 bg-white"
                } ${idx !== 0 ? "-start-[5px]" : ""}`}
              />

              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-[#2563EB]">
                  {step.index} /
                </span>
                <span className="font-mono text-xs text-neutral-500">
                  {step.duration}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-medium tracking-[-0.02em] text-[#0A0A0A]">
                {step.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                {step.description}
              </p>

              <div className="mt-6 border-t border-neutral-200 pt-4">
                <div className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                  {t("process.deliverableLabel")}
                </div>
                <div className="mt-1 font-mono text-xs text-[#0A0A0A]">
                  {step.output}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
