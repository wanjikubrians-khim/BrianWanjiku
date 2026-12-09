import { ArrowUpRight } from "lucide-react";
import { EXPERIENCE } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="background"
      className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left Sticky Heading */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#57534e]">
              Background
            </p>
            <h2 className="mt-3 text-3xl font-medium tracking-[-0.03em] text-[#141312] sm:text-4xl">
              Where I&apos;ve{" "}
              <span className="font-serif font-normal italic">built</span> &amp;
              led
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#57534e]">
              A mix of founding products, client engineering, institutional data
              reconciliation, and teaching others to ship.
            </p>
          </div>
        </div>

        {/* Right Clean Rows */}
        <div className="divide-y divide-[#141312]/12 border-y border-[#141312]/12 lg:col-span-8">
          {EXPERIENCE.map((item) => (
            <div
              key={`${item.role}-${item.organization}`}
              className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:gap-6"
            >
              <div className="font-mono text-xs text-[#78716c] sm:col-span-3 sm:pt-1">
                {item.period}
              </div>
              <div className="sm:col-span-9">
                <h3 className="text-lg font-medium text-[#141312]">
                  {item.role}
                </h3>
                <div className="mt-0.5 text-sm">
                  {item.orgUrl ? (
                    <a
                      href={item.orgUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#d9481f] hover:underline"
                    >
                      <span>{item.organization}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="text-[#57534e]">{item.organization}</span>
                  )}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#57534e]">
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
