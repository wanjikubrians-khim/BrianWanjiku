import { TESTIMONIALS } from "@/data/portfolio";

export function TestimonialsSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
          05 / Endorsements
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          What Collaborators Say
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {TESTIMONIALS.map((item) => (
          <figure
            key={item.author}
            className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111114] p-6"
          >
            <blockquote className="text-sm leading-relaxed text-zinc-300">
              &ldquo;{item.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6 border-t border-white/[0.06] pt-4">
              <div className="text-sm font-medium text-white">{item.author}</div>
              <div className="font-mono text-xs text-zinc-500">{item.role}</div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
