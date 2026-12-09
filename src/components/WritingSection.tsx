import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatPostDate, type BlogPostMeta } from "@/lib/blog";

interface WritingSectionProps {
  posts: BlogPostMeta[];
}

export function WritingSection({ posts }: WritingSectionProps) {
  if (posts.length === 0) return null;

  return (
    <section className="mx-auto max-w-6xl border-t border-black/[0.06] px-5 py-20 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#0a0a0a]">
            Writing
          </h2>
          <p className="mt-2 text-sm text-neutral-500">
            Notes on shipping ML systems and dependable tools.
          </p>
          <Link
            href="/blog"
            className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#0070f3] hover:underline"
          >
            <span>All articles</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="divide-y divide-black/[0.06] border-y border-black/[0.06] lg:col-span-8">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col justify-between gap-2 py-6 transition-colors sm:flex-row sm:items-baseline"
            >
              <div className="max-w-lg">
                <h3 className="text-base font-semibold text-[#0a0a0a] transition-colors group-hover:text-[#0070f3]">
                  {post.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-500">
                  {post.excerpt}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2 font-mono text-xs text-neutral-400">
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0a0a0a]" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
