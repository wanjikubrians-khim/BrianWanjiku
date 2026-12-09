"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SITE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Background", href: "/#background" },
  { label: "Writing", href: "/blog" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#141312]/10 bg-[#f4f1ea]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="text-sm font-semibold tracking-tight text-[#141312] transition-opacity hover:opacity-75"
        >
          {SITE.name}
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-[#57534e] transition-colors hover:text-[#141312]"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={SITE.resumeUrl}
            download
            className="text-sm text-[#57534e] transition-colors hover:text-[#141312]"
          >
            Resume
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/#contact"
            className="hidden items-center gap-1.5 rounded-sm bg-[#141312] px-4 py-2 text-xs font-medium tracking-wide text-[#f4f1ea] transition-colors hover:bg-[#d9481f] sm:inline-flex"
          >
            <span>Hire Me</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#141312]/15 text-[#141312] md:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[#141312]/10 bg-[#f4f1ea] px-5 py-5 md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-1 text-base text-[#141312]"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={SITE.resumeUrl}
              download
              onClick={() => setOpen(false)}
              className="py-1 text-base text-[#57534e]"
            >
              Resume (PDF)
            </a>
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-sm bg-[#141312] px-4 py-3 text-sm font-medium text-[#f4f1ea]"
            >
              <span>Hire Me</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
