"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { SITE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Experience", href: "/#experience" },
  { label: "Writing", href: "/blog" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-black/[0.06] bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-sm font-semibold tracking-tight text-[#0a0a0a]"
        >
          {SITE.name}
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[13px] text-neutral-500 transition-colors hover:text-[#0a0a0a]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={SITE.resumeUrl}
            download
            className="hidden text-[13px] text-neutral-500 transition-colors hover:text-[#0a0a0a] sm:inline-block"
          >
            Resume
          </a>

          <Link
            href="/#contact"
            className="hidden rounded-full bg-[#0a0a0a] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-neutral-800 sm:inline-flex"
          >
            Hire Me
          </Link>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/10 text-[#0a0a0a] md:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-black/[0.06] bg-white px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm text-neutral-700"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={SITE.resumeUrl}
              download
              onClick={() => setOpen(false)}
              className="text-sm text-neutral-500"
            >
              Resume (PDF)
            </a>
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex justify-center rounded-full bg-[#0a0a0a] px-4 py-2.5 text-sm font-medium text-white"
            >
              Hire Me
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
