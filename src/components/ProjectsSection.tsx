"use client";

import { useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { PROJECTS, type ProjectCategory } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Full-Stack",
  "AI & Data",
  "Client & Web",
];

const STATUS_STYLES: Record<string, string> = {
  Live: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  Venture: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  "Open Source": "border-sky-500/30 bg-sky-500/10 text-sky-300",
  "In Progress": "border-zinc-500/30 bg-zinc-500/10 text-zinc-300",
};

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>("All");

  const visibleProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="work" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Header + Filter */}
      <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            02 / Selected Work
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Projects &amp; Products
          </h2>
          <p className="mt-2 max-w-xl text-sm text-zinc-400">
            A curated selection of full-stack platforms, AI &amp; statistical systems,
            and client engagements shipped from Nairobi.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="inline-flex flex-wrap gap-1 rounded-xl border border-white/[0.08] bg-[#111114] p-1"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "bg-white text-zinc-950"
                    : "text-zinc-400 hover:text-zinc-200"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => (
          <article
            key={project.slug}
            className={cn(
              "group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111114] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/[0.18] hover:bg-[#141418]",
              project.featured && activeCategory === "All" && "lg:first:col-span-2"
            )}
          >
            <div>
              {/* Top Row: Status + Year */}
              <div className="flex items-center justify-between gap-2">
                <span
                  className={cn(
                    "inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px]",
                    STATUS_STYLES[project.status] ?? STATUS_STYLES["In Progress"]
                  )}
                >
                  {project.status}
                </span>
                <span className="font-mono text-xs text-zinc-500">
                  {project.category} · {project.year}
                </span>
              </div>

              {/* Title & Tagline */}
              <h3 className="mt-4 text-lg font-semibold tracking-tight text-white transition-colors group-hover:text-emerald-300">
                {project.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-zinc-300">
                {project.tagline}
              </p>

              {/* Description */}
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {project.description}
              </p>
            </div>

            {/* Bottom: Tech Stack + Links */}
            <div className="mt-6 pt-4 border-t border-white/[0.06]">
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/[0.06] bg-zinc-950/70 px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-4 text-xs">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-emerald-400 transition-colors hover:text-emerald-300"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-white"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>Source</span>
                  </a>
                )}
                {!project.liveUrl && !project.githubUrl && (
                  <span className="font-mono text-[11px] text-zinc-500">
                    Private / Stealth Build
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
