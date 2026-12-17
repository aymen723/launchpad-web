"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Capabilities", href: "#capabilities" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
];

export function BrandMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="6" fill="#0F172A" />
      <rect x="8" y="8" width="4" height="16" fill="#FFFFFF" />
      <rect x="15" y="13" width="4" height="11" fill="#FFFFFF" />
      <rect x="22" y="8" width="2.5" height="2.5" rx="0.5" fill="#2563EB" />
      <rect
        x="22"
        y="13"
        width="2.5"
        height="11"
        fill="#FFFFFF"
        fillOpacity="0.6"
      />
    </svg>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-[#FAFAFA]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Left: Brand */}
        <div className="flex flex-1 items-center">
          <a
            href="#"
            className="inline-flex items-center gap-2.5 text-[#0A0A0A] transition-opacity hover:opacity-80"
          >
            <BrandMark className="h-6 w-6 shrink-0" />
            <span className="text-[15px] font-medium tracking-[-0.02em]">
              Insight Pro
            </span>
          </a>
        </div>

        {/* Center: Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 md:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-neutral-600 transition-colors hover:text-[#0A0A0A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Future SaaS Auth Slot + Primary CTA */}
        <div className="hidden flex-1 items-center justify-end gap-5 md:flex">
          {/* Reserved visual space for future SaaS "Sign In" link */}
          <span className="h-4 w-px bg-neutral-200" aria-hidden="true" />
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#0F172A] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
          >
            Start a Project
            <ArrowUpRight size={16} strokeWidth={1.5} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-neutral-200 bg-white text-[#0A0A0A] md:hidden"
        >
          {mobileOpen ? (
            <X size={18} strokeWidth={1.5} />
          ) : (
            <Menu size={18} strokeWidth={1.5} />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-neutral-200 bg-white px-6 py-4 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-sm text-neutral-600 transition-colors hover:text-[#0A0A0A]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 border-t border-neutral-200 pt-3">
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-[#0F172A] px-4 py-2.5 text-sm font-medium text-white"
              >
                Start a Project
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
