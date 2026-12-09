import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ARCHIVE_PROJECTS, FEATURED_PROJECTS } from "@/data/portfolio";

export function ProjectsSection() {
  return (
    <section
      id="work"
      className="mx-auto max-w-7xl border-t border-[#141312]/12 px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      {/* Section Header */}
      <div className="mb-16 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#57534e]">
            Selected Work
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-[-0.03em] text-[#141312] sm:text-5xl">
            Shipped{" "}
            <span className="font-serif font-normal italic">products</span> &amp;
            systems
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-[#57534e]">
          Four flagship builds below, followed by the wider archive of client
          platforms, data tools, and experiments.
        </p>
      </div>

      {/* Flagship Editorial Spreads */}
      <div className="space-y-20 lg:space-y-28">
        {FEATURED_PROJECTS.map((project, idx) => {
          const reversed = idx % 2 === 1;

          return (
            <article
              key={project.slug}
              className="grid grid-cols-1 items-center gap-8 border-t border-[#141312]/10 pt-12 lg:grid-cols-12 lg:gap-12 lg:pt-16"
            >
              {/* Visual Showcase (7 cols) */}
              <div
                className={
                  reversed ? "lg:col-span-7 lg:order-2" : "lg:col-span-7"
                }
              >
                <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[#141312]/10 bg-[#e7e3da]">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              {/* Editorial Story (5 cols) */}
              <div
                className={
                  reversed ? "lg:col-span-5 lg:order-1" : "lg:col-span-5"
                }
              >
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[#57534e]">
                  <span>
                    {project.index} / {project.role}
                  </span>
                  <span>{project.year}</span>
                </div>

                <h3 className="mt-4 text-3xl font-medium tracking-[-0.025em] text-[#141312] sm:text-4xl">
                  {project.title}
                </h3>

                <p className="mt-4 text-base font-medium leading-snug text-[#141312]">
                  {project.summary}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#57534e]">
                  {project.details}
                </p>

                {/* Inline Stack */}
                <div className="mt-6 flex flex-wrap gap-x-3 gap-y-1.5 border-t border-[#141312]/10 pt-4 font-mono text-[11px] text-[#57534e]">
                  {project.tech.map((t, i) => (
                    <span key={t}>
                      {t}
                      {i < project.tech.length - 1 ? " ·" : ""}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="mt-7 flex flex-wrap items-center gap-6">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border-b border-[#141312] pb-0.5 text-sm font-medium text-[#141312] transition-colors hover:border-[#d9481f] hover:text-[#d9481f]"
                    >
                      <span>Visit Live Site</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-[#57534e] transition-colors hover:text-[#141312]"
                    >
                      <span>Source Code</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {!project.liveUrl && !project.githubUrl && (
                    <span className="font-mono text-xs text-[#78716c]">
                      Active Venture · Private Repo
                    </span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Interactive Archive Index */}
      <div className="mt-24 pt-12 border-t border-[#141312]/12">
        <div className="mb-8 flex items-baseline justify-between">
          <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#57534e]">
            More Shipped Work &amp; Open Source
          </h3>
          <span className="font-mono text-xs text-[#78716c]">
            {ARCHIVE_PROJECTS.length} projects
          </span>
        </div>

        <div className="divide-y divide-[#141312]/12 border-y border-[#141312]/12">
          {ARCHIVE_PROJECTS.map((item) => {
            const href = item.liveUrl || item.githubUrl || "#";
            return (
              <a
                key={item.title}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-1 items-center gap-2 px-3 py-5 transition-colors duration-200 hover:bg-[#141312] hover:text-[#f4f1ea] sm:grid-cols-12 sm:gap-4 sm:px-4"
              >
                <span className="text-base font-medium sm:col-span-3">
                  {item.title}
                </span>
                <span className="text-sm text-[#57534e] transition-colors group-hover:text-[#d6d3cb] sm:col-span-5">
                  {item.scope}
                </span>
                <span className="font-mono text-xs text-[#78716c] transition-colors group-hover:text-[#a8a29e] sm:col-span-3">
                  {item.tech}
                </span>
                <span className="flex items-center justify-between font-mono text-xs sm:col-span-1 sm:justify-end sm:gap-2">
                  <span className="text-[#78716c] group-hover:text-[#a8a29e]">
                    {item.year}
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
