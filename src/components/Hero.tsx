import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { SITE } from "@/data/portfolio";

export function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:px-12 lg:pb-28 lg:pt-20">
      {/* Hairline Meta Strip */}
      <div className="mb-12 flex flex-wrap items-center justify-between gap-3 border-b border-[#141312]/12 pb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#57534e]">
        <span>Nairobi, Kenya · Remote Worldwide</span>
        <span>Founder, KHIM-TECH</span>
        <span className="hidden sm:inline">Next.js · Python · Data &amp; AI</span>
      </div>

      {/* Asymmetric Editorial Split */}
      <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left: Massive Typography + Pitch */}
        <div className="lg:col-span-8">
          <h1 className="text-[2.65rem] font-medium leading-[1.03] tracking-[-0.035em] text-[#141312] sm:text-6xl lg:text-[5rem]">
            I build{" "}
            <span className="font-serif font-normal italic text-[#d9481f]">
              products
            </span>{" "}
            that ship — and{" "}
            <span className="font-serif font-normal italic">data systems</span>{" "}
            that hold up.
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-relaxed text-[#44403c] sm:text-lg">
            Full-stack software engineer and statistician. I take raw ideas,
            stalled repositories, and messy data pipelines from Figma or Jupyter
            into fast, reliable production software — built for real users.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="#work"
              className="inline-flex items-center gap-2 rounded-sm bg-[#141312] px-6 py-3.5 text-sm font-medium text-[#f4f1ea] transition-colors hover:bg-[#d9481f]"
            >
              <span>See Selected Work</span>
              <ArrowDownRight className="h-4 w-4" />
            </Link>

            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-sm border border-[#141312]/25 px-6 py-3.5 text-sm font-medium text-[#141312] transition-colors hover:border-[#141312] hover:bg-[#141312]/[0.04]"
            >
              <span>Hire Me / Project Takeover</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Right: Framed Editorial Portrait */}
        <div className="lg:col-span-4">
          <figure className="ml-auto max-w-sm lg:max-w-none">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-[#141312]/12 bg-[#e7e3da]">
              <Image
                src="/images/brian.jpeg"
                alt="Brian Wanjiku"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover object-top"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#57534e]">
              <span>{SITE.name}</span>
              <a
                href={SITE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#141312]/30 underline-offset-4 transition-colors hover:text-[#141312]"
              >
                @{SITE.handle}
              </a>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
