"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import { BrandMark } from "./Navbar";

const footerColumns = [
  {
    title: "Studio",
    links: [
      { label: "Capabilities", href: "#capabilities" },
      { label: "Selected Work", href: "#work" },
      { label: "Process", href: "#process" },
      { label: "Start a Project", href: "#contact" },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "Docs", href: "#contact", badge: "Beta" },
      { label: "Pricing", href: "#contact" },
      { label: "Status", href: "#contact", statusDot: true },
      { label: "Changelog", href: "#contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "#contact" },
      { label: "Terms", href: "#contact" },
      { label: "Security", href: "#contact" },
    ],
  },
];

export default function Footer() {
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [track, setTrack] = useState("Custom Software & Apps");
  const [brief, setBrief] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  function closeModal() {
    setModalOpen(false);
    setSubmitted(false);
  }

  return (
    <>
      {/* Final CTA Section */}
      <section
        id="contact"
        className="scroll-mt-16 border-t border-neutral-200 py-24 md:py-32"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-start justify-between gap-8 rounded-xl border border-neutral-200 bg-white p-8 sm:p-12 md:flex-row md:items-end md:p-16">
            <div className="max-w-2xl">
              <div className="font-mono text-xs uppercase tracking-wider text-neutral-500">
                04 / Start a Project
              </div>
              <h2 className="mt-4 text-3xl font-medium leading-[1.1] tracking-[-0.03em] text-[#0A0A0A] md:text-5xl">
                Ready to ship software and growth that hold up in production?
              </h2>
              <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-neutral-600">
                Book a 30-minute technical discovery call. We will review your
                roadmap, architecture, and acquisition goals and return a clear
                execution plan within 48 hours.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#0F172A] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
            >
              Start a Project
              <ArrowUpRight size={16} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </section>

      {/* Structured Multi-Column Footer */}
      <footer className="border-t border-neutral-200 bg-[#FAFAFA]">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid gap-12 md:grid-cols-12">
            {/* Brand Column */}
            <div className="md:col-span-5">
              <a
                href="#"
                className="inline-flex items-center gap-2.5 text-[#0A0A0A]"
              >
                <BrandMark className="h-6 w-6 shrink-0" />
                <span className="text-[15px] font-medium tracking-[-0.02em]">
                  Insight Pro
                </span>
              </a>
              <p className="mt-4 max-w-[38ch] text-sm leading-relaxed text-neutral-600">
                Product-first engineering studio building custom software,
                web/mobile apps, and measurable growth systems.
              </p>
              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1 font-mono text-xs text-neutral-600">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                Systems operational
              </div>
            </div>

            {/* Navigation Columns */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
              {footerColumns.map((col) => (
                <div key={col.title}>
                  <div className="font-mono text-xs uppercase tracking-wider text-neutral-500">
                    {col.title}
                  </div>
                  <ul className="mt-4 space-y-3 text-sm">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="inline-flex items-center gap-2 text-neutral-600 transition-colors hover:text-[#0A0A0A]"
                        >
                          {link.label}
                          {"badge" in link && link.badge && (
                            <span className="rounded border border-neutral-200 bg-white px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                              {link.badge}
                            </span>
                          )}
                          {"statusDot" in link && link.statusDot && (
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-[#2563EB]"
                              aria-hidden="true"
                            />
                          )}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Legal / Meta Bar */}
          <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-neutral-200 pt-8 font-mono text-xs text-neutral-500 sm:flex-row sm:items-center">
            <span>© {new Date().getFullYear()} Insight Pro. All rights reserved.</span>
            <span>hello@insightpro.io</span>
          </div>
        </div>
      </footer>

      {/* Minimal Project Brief Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/40 p-4"
        >
          <div className="w-full max-w-lg rounded-xl border border-neutral-200 bg-white p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-4">
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-neutral-500">
                  Discovery Brief
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1 text-xl font-medium tracking-[-0.02em] text-[#0A0A0A]"
                >
                  Start a Project with Insight Pro
                </h3>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close dialog"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-neutral-200 text-neutral-600 transition-colors hover:bg-neutral-50 hover:text-[#0A0A0A]"
              >
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>

            {submitted ? (
              <div className="py-8">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#2563EB]">
                  <CheckCircle2 size={16} strokeWidth={1.5} />
                  Brief received
                </div>
                <h4 className="mt-3 text-lg font-medium text-[#0A0A0A]">
                  Thanks, {name || "team"}. We will reply within 24 hours.
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  Our engineering lead will review your brief for{" "}
                  <span className="font-medium text-[#0A0A0A]">{track}</span>{" "}
                  and send discovery call times to{" "}
                  <span className="font-mono text-xs text-[#0A0A0A]">
                    {email}
                  </span>
                  .
                </p>
                <button
                  type="button"
                  onClick={closeModal}
                  className="mt-6 rounded-md bg-[#0F172A] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
                >
                  Return to page
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="brief-name"
                      className="block font-mono text-xs uppercase tracking-wider text-neutral-500"
                    >
                      Name
                    </label>
                    <input
                      id="brief-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="mt-1.5 w-full rounded-md border border-neutral-200 bg-[#FAFAFA] px-3 py-2 text-sm text-[#0A0A0A] outline-none transition-colors focus:border-[#2563EB] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="brief-email"
                      className="block font-mono text-xs uppercase tracking-wider text-neutral-500"
                    >
                      Work Email
                    </label>
                    <input
                      id="brief-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="mt-1.5 w-full rounded-md border border-neutral-200 bg-[#FAFAFA] px-3 py-2 text-sm text-[#0A0A0A] outline-none transition-colors focus:border-[#2563EB] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="brief-track"
                    className="block font-mono text-xs uppercase tracking-wider text-neutral-500"
                  >
                    Primary Track
                  </label>
                  <select
                    id="brief-track"
                    value={track}
                    onChange={(e) => setTrack(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-neutral-200 bg-[#FAFAFA] px-3 py-2 text-sm text-[#0A0A0A] outline-none transition-colors focus:border-[#2563EB] focus:bg-white"
                  >
                    <option>Custom Software &amp; Apps</option>
                    <option>Growth &amp; Marketing Systems</option>
                    <option>Product Strategy &amp; SaaS Beta</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="brief-notes"
                    className="block font-mono text-xs uppercase tracking-wider text-neutral-500"
                  >
                    Project Scope
                  </label>
                  <textarea
                    id="brief-notes"
                    rows={3}
                    required
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Briefly describe what you are building, target timeline, and key metrics."
                    className="mt-1.5 w-full rounded-md border border-neutral-200 bg-[#FAFAFA] px-3 py-2 text-sm text-[#0A0A0A] outline-none transition-colors focus:border-[#2563EB] focus:bg-white"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="rounded-md border border-neutral-200 px-4 py-2 text-sm text-neutral-600 transition-colors hover:bg-neutral-50 hover:text-[#0A0A0A]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#0F172A] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
                  >
                    Request Discovery Call
                    <ArrowUpRight size={16} strokeWidth={1.5} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
