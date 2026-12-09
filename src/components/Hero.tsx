import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileDown, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { SITE } from "@/data/portfolio";

export function Hero() {
  return (
    <section className="relative mx-auto max-w-6xl px-4 pb-16 pt-20 sm:px-6 sm:pt-28 lg:px-8 lg:pt-32">
      <div className="max-w-3xl">
        {/* Status Pill */}
        <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 text-xs text-zinc-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span>{SITE.availability}</span>
          <span className="hidden text-zinc-600 sm:inline">·</span>
          <span className="hidden font-mono text-zinc-400 sm:inline">{SITE.location}</span>
        </div>

        {/* Display Headline */}
        <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
          {SITE.headline}
        </h1>

        {/* Subcopy */}
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          I&apos;m <span className="font-medium text-zinc-100">{SITE.name}</span> —{" "}
          {SITE.bio}
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Link
            href="#work"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-medium text-zinc-950 transition-all hover:bg-zinc-200"
          >
            <span>Explore Selected Work</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="#contact"
            className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/[0.2] hover:bg-white/[0.06]"
          >
            <span>Start a Conversation</span>
          </Link>

          <a
            href={SITE.resumeUrl}
            download
            className="inline-flex items-center gap-2 rounded-xl border border-transparent px-3.5 py-2.5 text-sm text-zinc-400 transition-colors hover:text-zinc-100"
          >
            <FileDown className="h-4 w-4" />
            <span>Resume</span>
          </a>
        </div>

        {/* Quick Social Row */}
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/[0.06] pt-7 text-xs text-zinc-400">
          <a
            href={SITE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-100"
          >
            <Github className="h-3.5 w-3.5" />
            <span>github.com/{SITE.handle}</span>
          </a>
          <a
            href={SITE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-100"
          >
            <Linkedin className="h-3.5 w-3.5" />
            <span>LinkedIn</span>
          </a>
          <a
            href={`mailto:${SITE.email}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-100"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>{SITE.email}</span>
          </a>
          <a
            href={SITE.socials.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-emerald-400"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>WhatsApp</span>
          </a>
          <a
            href={SITE.socials.khimTech}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-emerald-400/90 transition-colors hover:text-emerald-300"
          >
            <span>KHIM-TECH</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
