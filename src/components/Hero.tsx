import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/data/portfolio";

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-6 sm:pt-24 lg:px-8 lg:pb-28 lg:pt-28">
      <div className="mx-auto max-w-3xl text-center">
        {/* Clean Avatar Identity Chip */}
        <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-black/[0.08] bg-[#f5f5f7] py-1.5 pl-1.5 pr-4">
          <div className="relative h-6 w-6 overflow-hidden rounded-full">
            <Image
              src="/images/brian.jpeg"
              alt="Brian Wanjiku"
              fill
              sizes="24px"
              className="object-cover object-top"
              priority
            />
          </div>
          <span className="text-xs font-medium text-[#0a0a0a]">
            {SITE.name}
          </span>
          <span className="text-xs text-neutral-400">·</span>
          <span className="text-xs text-neutral-500">
            Founder, KHIM-TECH · Nairobi
          </span>
        </div>

        {/* Crisp Apple/Vercel Display Headline */}
        <h1 className="text-4xl font-semibold leading-[1.06] tracking-[-0.04em] text-[#0a0a0a] sm:text-6xl lg:text-[4.25rem]">
          Full-stack products &amp; data systems, built to ship.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-neutral-500 sm:text-lg">
          Software engineer and statistician. I take raw ideas, stalled
          codebases, and messy data pipelines from concept to fast, production
          software people actually use.
        </p>

        {/* Pill CTAs */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="#work"
            className="inline-flex items-center gap-2 rounded-full bg-[#0a0a0a] px-6 py-3 text-sm font-medium text-white transition-all hover:bg-neutral-800"
          >
            <span>View Selected Work</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-black/[0.1] bg-[#f5f5f7] px-6 py-3 text-sm font-medium text-[#0a0a0a] transition-colors hover:bg-neutral-200/70"
          >
            <span>Hire Me or Hand Over a Project</span>
          </Link>
        </div>

        {/* Quiet Stack Line */}
        <p className="mt-12 font-mono text-[11px] tracking-wide text-neutral-400">
          Next.js · TypeScript · Python · Supabase · R · Docker · Pesapal / M-Pesa
        </p>
      </div>
    </section>
  );
}
