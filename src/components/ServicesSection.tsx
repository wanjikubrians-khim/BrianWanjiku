import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ENDORSEMENTS, SERVICES } from "@/data/portfolio";

export function ServicesSection() {
  return (
    <section id="services" className="border-y border-black/[0.06] bg-[#f5f5f7]">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#0a0a0a] sm:text-4xl">
              Bring me in when it needs to ship.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-500 sm:text-base">
              Whether you need a product built from zero, a stalled codebase
              rescued, or a data model moved into production.
            </p>
          </div>

          <Link
            href="#contact"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-[#0a0a0a] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-neutral-800"
          >
            <span>Discuss a Project</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* 3 Crisp White Cards on Silver Stage */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {SERVICES.map((service) => (
            <div
              key={service.number}
              className="flex flex-col justify-between rounded-2xl border border-black/[0.06] bg-white p-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)]"
            >
              <div>
                <span className="font-mono text-xs text-neutral-400">
                  {service.number}
                </span>
                <h3 className="mt-3 text-lg font-semibold tracking-tight text-[#0a0a0a]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-500">
                  {service.description}
                </p>
              </div>

              <ul className="mt-6 space-y-2 border-t border-black/[0.06] pt-4 text-xs text-neutral-600">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#0070f3]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Clean Client Proof Row */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-black/[0.06] pt-10 md:grid-cols-3">
          {ENDORSEMENTS.map((item) => (
            <figure key={item.author}>
              <blockquote className="text-sm leading-relaxed text-neutral-700">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-3 text-xs font-medium text-[#0a0a0a]">
                {item.author}{" "}
                <span className="font-normal text-neutral-400">
                  · {item.role}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
