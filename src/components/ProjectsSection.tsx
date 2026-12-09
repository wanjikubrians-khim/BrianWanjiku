import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ARCHIVE_PROJECTS, FEATURED_PROJECTS } from "@/data/portfolio";

export function ProjectsSection() {
  return (
    <section
      id="work"
      className="mx-auto max-w-6xl border-t border-black/[0.06] px-5 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      {/* Header */}
      <div className="mb-12 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#0a0a0a] sm:text-4xl">
            Selected Work
          </h2>
          <p className="mt-2 text-sm text-neutral-500">
            Production web platforms, consumer marketplaces, and engineering tools.
          </p>
        </div>
        <span className="font-mono text-xs text-neutral-400">
          2025 — 2026
        </span>
      </div>

      {/* 2-Column Apple-Style Silver Showcase Stages */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {FEATURED_PROJECTS.map((project) => (
          <article
            key={project.slug}
            className="group flex flex-col overflow-hidden rounded-3xl border border-black/[0.06] bg-[#f5f5f7] transition-all duration-300 hover:border-black/[0.12] hover:shadow-[0_16px_40px_rgba(0,0,0,0.06)]"
          >
            {/* Visual Stage */}
            <div className="p-4 pb-0 sm:p-5 sm:pb-0">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.05)]">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-[#0a0a0a]">
                    {project.title}
                  </h3>
                  <span className="font-mono text-xs text-neutral-400">
                    {project.year}
                  </span>
                </div>

                <p className="mt-2 text-sm font-medium text-neutral-800">
                  {project.summary}
                </p>

                <p className="mt-2 text-sm leading-relaxed text-neutral-500">
                  {project.details}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.06] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] text-neutral-600 ring-1 ring-black/[0.06]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 text-xs font-medium">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#0070f3] transition-colors hover:text-[#0051b3]"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-neutral-600 transition-colors hover:text-[#0a0a0a]"
                    >
                      <span>Code</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {!project.liveUrl && !project.githubUrl && (
                    <span className="font-mono text-[11px] text-neutral-400">
                      KHIM-TECH Venture
                    </span>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Crisp Vercel-Style Archive Table */}
      <div className="mt-16">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-[#0a0a0a]">
            More Shipped Projects
          </h3>
          <span className="font-mono text-xs text-neutral-400">
            {ARCHIVE_PROJECTS.length} repos &amp; builds
          </span>
        </div>

        <div className="divide-y divide-black/[0.06] rounded-2xl border border-black/[0.06] bg-white">
          {ARCHIVE_PROJECTS.map((item) => {
            const href = item.liveUrl || item.githubUrl || "#";
            return (
              <a
                key={item.title}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-1 items-center gap-1.5 px-5 py-4 transition-colors hover:bg-[#f5f5f7] sm:grid-cols-12 sm:gap-4"
              >
                <span className="text-sm font-medium text-[#0a0a0a] sm:col-span-3">
                  {item.title}
                </span>
                <span className="text-sm text-neutral-500 sm:col-span-5">
                  {item.scope}
                </span>
                <span className="font-mono text-xs text-neutral-400 sm:col-span-3">
                  {item.tech}
                </span>
                <span className="flex items-center justify-between font-mono text-xs text-neutral-400 sm:col-span-1 sm:justify-end sm:gap-2">
                  <span>{item.year}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0a0a0a]" />
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
