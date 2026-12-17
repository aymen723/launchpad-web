const steps = [
  {
    index: "01",
    title: "Discover",
    duration: "30-min free audit",
    description:
      "We run a mystery-shopper check on your DMs, audit your ad creative, and quantify lost orders, slow replies, and COD return costs.",
    output: "Diagnostic & KPI baseline",
  },
  {
    index: "02",
    title: "Architect",
    duration: "Days 2–4",
    description:
      "We lock a written scope with fixed pricing, clear deliverables, and a unified blueprint covering content, chatbots, courier APIs, or custom apps.",
    output: "Written spec & fixed quote",
  },
  {
    index: "03",
    title: "Build & Launch",
    duration: "Weeks 1–4",
    description:
      "Our studio produces your launch creatives while engineering deploys your AI chatbot, COD confirmation flow, and custom software—followed by team training.",
    output: "Production launch & handoff",
  },
  {
    index: "04",
    title: "Scale & Market",
    duration: "Monthly cadence",
    description:
      "We manage campaigns, maintain hosting and APIs, and report monthly on real commercial metrics: confirmed orders, return rates, and cost per sale.",
    output: "Live sales & CPA reporting",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="scroll-mt-16 border-t border-neutral-200 bg-white py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="font-mono text-xs uppercase tracking-wider text-neutral-500">
            03 / Process
          </div>
          <h2 className="mt-4 text-3xl font-medium leading-[1.1] tracking-[-0.03em] text-[#0A0A0A] md:text-5xl">
            From diagnostic audit to automated revenue.
          </h2>
          <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-neutral-600">
            We deploy proven reusable software modules alongside tailored
            production so you launch in weeks, not quarters.
          </p>
        </div>

        {/* Horizontal 4-Step Hairline Timeline */}
        <ol className="mt-16 grid grid-cols-1 border-t border-neutral-200 md:grid-cols-4">
          {steps.map((step, idx) => (
            <li
              key={step.index}
              className={`relative pt-8 pb-8 md:pr-8 md:pb-0 ${
                idx !== 0
                  ? "border-t border-neutral-200 md:border-t-0 md:border-l md:pl-8"
                  : ""
              }`}
            >
              {/* Timeline Hairline Node */}
              <span
                aria-hidden="true"
                className={`absolute -top-[5px] left-0 hidden h-2.5 w-2.5 rounded-full border md:block ${
                  idx === 0
                    ? "border-[#2563EB] bg-[#2563EB]"
                    : "border-neutral-300 bg-white"
                } ${idx !== 0 ? "-left-[5px]" : ""}`}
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
                  Deliverable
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
