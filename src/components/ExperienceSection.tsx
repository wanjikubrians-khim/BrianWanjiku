import { ArrowUpRight } from "lucide-react";
import { EXPERIENCE } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#0a0a0a]">
            Experience
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-neutral-500">
            Founding products, client engineering, institutional data work, and
            mentoring developers.
          </p>
        </div>

        <div className="divide-y divide-black/[0.06] border-y border-black/[0.06] lg:col-span-8">
          {EXPERIENCE.map((item) => (
            <div
              key={`${item.role}-${item.organization}`}
              className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-6"
            >
              <div className="font-mono text-xs text-neutral-400 sm:col-span-3 sm:pt-0.5">
                {item.period}
              </div>
              <div className="sm:col-span-9">
                <h3 className="text-base font-semibold text-[#0a0a0a]">
                  {item.role}
                </h3>
                <div className="mt-0.5 text-sm">
                  {item.orgUrl ? (
                    <a
                      href={item.orgUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#0070f3] hover:underline"
                    >
                      <span>{item.organization}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="text-neutral-500">{item.organization}</span>
                  )}
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-500">
                  {item.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
