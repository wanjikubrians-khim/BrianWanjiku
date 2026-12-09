import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ENDORSEMENTS, SERVICES } from "@/data/portfolio";

export function ServicesSection() {
  return (
    <section id="services" className="bg-[#121110] text-[#f4f1ea]">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        {/* Top Row */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#d9481f]">
              How I Can Help
            </p>
            <h2 className="mt-4 text-3xl font-medium leading-[1.08] tracking-[-0.03em] text-[#f4f1ea] sm:text-5xl lg:text-6xl">
              Bring me in when it needs to{" "}
              <span className="font-serif font-normal italic text-[#e5d5c5]">
                actually ship.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-sm bg-[#f4f1ea] px-6 py-3.5 text-sm font-medium text-[#121110] transition-colors hover:bg-[#d9481f] hover:text-[#f4f1ea]"
            >
              <span>Discuss Your Project</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* 3 Capabilities Columns */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-[#f4f1ea]/15 pt-12 md:grid-cols-3 lg:gap-12">
          {SERVICES.map((service) => (
            <div key={service.number} className="flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs text-[#d9481f]">
                  {service.number}
                </span>
                <h3 className="mt-4 text-xl font-medium tracking-tight text-[#f4f1ea]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#a8a29e]">
                  {service.description}
                </p>
              </div>

              <ul className="mt-8 space-y-2.5 border-t border-[#f4f1ea]/10 pt-5 text-xs text-[#d6d3cb]">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#d9481f]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Subtle Client Proof Strip */}
        <div className="mt-20 grid grid-cols-1 gap-8 border-t border-[#f4f1ea]/15 pt-12 md:grid-cols-3">
          {ENDORSEMENTS.map((item) => (
            <figure key={item.author}>
              <blockquote className="font-serif text-xl leading-snug text-[#f4f1ea]/90">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4 font-mono text-[11px] uppercase tracking-wider text-[#a8a29e]">
                {item.author} — {item.role}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
