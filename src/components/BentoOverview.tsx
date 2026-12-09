import Image from "next/image";
import { ArrowUpRight, Building2, Code2, GitBranch, MapPin, Sparkles } from "lucide-react";
import { SITE, SKILL_GROUPS } from "@/data/portfolio";
import type { GitHubStats } from "@/lib/github";
import { LocalClock } from "./LocalClock";

interface BentoOverviewProps {
  github: GitHubStats;
}

export function BentoOverview({ github }: BentoOverviewProps) {
  return (
    <section id="overview" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            01 / Overview
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            At a Glance
          </h2>
        </div>
        <p className="hidden font-mono text-xs text-zinc-500 sm:block">
          &ldquo;{SITE.quote}&rdquo;
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
        {/* Card 1: Current Venture & Focus (4 cols) */}
        <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111114] p-6 transition-colors hover:border-white/[0.16] md:col-span-4">
          <div className="flex items-start justify-between gap-4">
            <div className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs text-emerald-300">
              <Building2 className="h-3.5 w-3.5" />
              <span>Venture · KHIM-TECH</span>
            </div>
            <a
              href={SITE.socials.khimTech}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-zinc-400 transition-colors hover:text-white"
            >
              <span>Visit studio</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-6">
            <h3 className="text-xl font-semibold tracking-tight text-white">
              Formalizing services &amp; shipping AI-native software in Africa
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Through <span className="text-zinc-200">KHIM-TECH</span>, I lead end-to-end
              engineering for products like <span className="text-zinc-200">Mama Fua / Gleamm</span>{" "}
              (a two-sided marketplace connecting Kenyan households with vetted cleaners),{" "}
              <span className="text-zinc-200">RoamAfrica</span>, and custom AI/data platforms.
              My work sits at the intersection of statistical rigor and production web systems.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/[0.06] pt-5">
            <div>
              <div className="font-mono text-xl font-semibold text-white">4+</div>
              <div className="mt-0.5 text-xs text-zinc-500">Years building</div>
            </div>
            <div>
              <div className="font-mono text-xl font-semibold text-white">25+</div>
              <div className="mt-0.5 text-xs text-zinc-500">Apps &amp; platforms</div>
            </div>
            <div>
              <div className="font-mono text-xl font-semibold text-white">50+</div>
              <div className="mt-0.5 text-xs text-zinc-500">Devs mentored</div>
            </div>
          </div>
        </div>

        {/* Card 2: Profile Portrait + Live Nairobi Time (2 cols) */}
        <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111114] p-5 transition-colors hover:border-white/[0.16] md:col-span-2">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/[0.06] bg-zinc-900">
            <Image
              src="/images/brian.jpeg"
              alt="Brian Wanjiku"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
              priority
            />
          </div>

          <div className="mt-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs text-zinc-300">
              <MapPin className="h-3.5 w-3.5 text-emerald-400" />
              <span>{SITE.location}</span>
            </div>
            <LocalClock />
          </div>
        </div>

        {/* Card 3: Live GitHub Telemetry (2 cols) */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111114] p-6 transition-colors hover:border-white/[0.16] md:col-span-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
              <GitBranch className="h-3.5 w-3.5 text-emerald-400" />
              <span>GitHub</span>
            </div>
            <a
              href={SITE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs text-zinc-400 transition-colors hover:text-white"
            >
              <span>@{SITE.handle}</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>

          <div className="my-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/[0.06] bg-zinc-950/60 p-3.5">
              <div className="font-mono text-2xl font-semibold text-white">
                {github.publicRepos}
              </div>
              <div className="mt-1 text-xs text-zinc-500">Public Repos</div>
            </div>
            <div className="rounded-xl border border-white/[0.06] bg-zinc-950/60 p-3.5">
              <div className="font-mono text-2xl font-semibold text-white">
                {github.followers}
              </div>
              <div className="mt-1 text-xs text-zinc-500">Followers</div>
            </div>
          </div>

          <div className="space-y-3 border-t border-white/[0.06] pt-4">
            <div className="flex flex-wrap gap-1.5">
              {github.topLanguages.map((lang) => (
                <span
                  key={lang.name}
                  className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                >
                  {lang.name}
                </span>
              ))}
            </div>

            {github.latestRepo && (
              <a
                href={github.latestRepo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-zinc-950/50 px-3 py-2 text-xs transition-colors hover:border-emerald-500/30"
              >
                <span className="truncate text-zinc-400">
                  Latest:{" "}
                  <span className="font-mono text-zinc-200">
                    {github.latestRepo.name}
                  </span>
                </span>
                <span className="ml-2 shrink-0 font-mono text-[10px] text-zinc-500">
                  {github.latestRepo.updatedAt}
                </span>
              </a>
            )}
          </div>
        </div>

        {/* Card 4: Core Stack Matrix (4 cols) */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111114] p-6 transition-colors hover:border-white/[0.16] md:col-span-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
              <Code2 className="h-3.5 w-3.5 text-emerald-400" />
              <span>Technical Stack</span>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
              <Sparkles className="h-3.5 w-3.5 text-emerald-400/80" />
              <span>Production-tested</span>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.label}
                className="rounded-xl border border-white/[0.06] bg-zinc-950/50 p-4"
              >
                <div className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                  {group.label}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 text-xs text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
