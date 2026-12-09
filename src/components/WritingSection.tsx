import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { formatPostDate, type BlogPostMeta } from "@/lib/blog";

interface WritingSectionProps {
  posts: BlogPostMeta[];
}

export function WritingSection({ posts }: WritingSectionProps) {
  if (posts.length === 0) return null;

  return (
    <section id="writing" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            04 / Writing
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Notes on Engineering &amp; ML
          </h2>
        </div>

        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-white"
        >
          <span>All articles</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {posts.slice(0, 4).map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111114] p-6 transition-all hover:border-white/[0.16] hover:bg-[#141418]"
          >
            <div>
              <div className="flex items-center gap-3 font-mono text-xs text-zinc-500">
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {post.readingTimeMinutes} min read
                </span>
              </div>

              <h3 className="mt-3 text-lg font-semibold tracking-tight text-white transition-colors group-hover:text-emerald-300">
                {post.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {post.excerpt}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-4">
              <div className="flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/[0.06] bg-zinc-950/70 px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400">
                Read <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
