import { ArrowUpRight } from "lucide-react";
import { EXPERIENCE } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
          03 / Experience
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Career &amp; Organizations
        </h2>
      </div>

      <div className="relative space-y-6 before:absolute before:bottom-2 before:left-[11px] before:top-2 before:w-px before:bg-white/[0.08]">
        {EXPERIENCE.map((item) => (
          <div key={`${item.role}-${item.organization}`} className="relative pl-9">
            {/* Timeline dot */}
            <span className="absolute left-[7px] top-6 h-2.5 w-2.5 rounded-full border-2 border-emerald-400 bg-[#09090b]" />

            <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 transition-colors hover:border-white/[0.15]">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-base font-semibold text-white">
                    {item.role}
                  </h3>
                  <div className="mt-0.5 flex flex-wrap items-center gap-2 text-sm">
                    {item.orgUrl ? (
                      <a
                        href={item.orgUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-emerald-400 hover:text-emerald-300"
                      >
                        <span>{item.organization}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="font-medium text-zinc-300">
                        {item.organization}
                      </span>
                    )}
                    <span className="text-zinc-600">·</span>
                    <span className="text-zinc-500">{item.location}</span>
                  </div>
                </div>

                <span className="w-fit rounded-lg border border-white/[0.07] bg-zinc-950/70 px-2.5 py-1 font-mono text-xs text-zinc-400">
                  {item.period}
                </span>
              </div>

              <p className="mt-3 text-sm text-zinc-400">{item.summary}</p>

              <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4 text-sm text-zinc-400">
                {item.highlights.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400/80" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
