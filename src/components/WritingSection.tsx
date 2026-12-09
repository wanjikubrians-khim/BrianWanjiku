import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatPostDate, type BlogPostMeta } from "@/lib/blog";

interface WritingSectionProps {
  posts: BlogPostMeta[];
}

export function WritingSection({ posts }: WritingSectionProps) {
  if (posts.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl border-t border-[#141312]/12 px-5 py-20 sm:px-8 lg:px-12">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#57534e]">
            Writing
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-[-0.03em] text-[#141312] sm:text-4xl">
            Field{" "}
            <span className="font-serif font-normal italic">notes</span>
          </h2>
          <Link
            href="/blog"
            className="mt-4 inline-flex items-center gap-1 border-b border-[#141312]/30 pb-0.5 text-sm text-[#141312] transition-colors hover:border-[#d9481f] hover:text-[#d9481f]"
          >
            <span>Read all articles</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="divide-y divide-[#141312]/12 border-y border-[#141312]/12 lg:col-span-8">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col justify-between gap-3 py-7 transition-colors sm:flex-row sm:items-baseline"
            >
              <div className="max-w-xl">
                <h3 className="text-lg font-medium text-[#141312] transition-colors group-hover:text-[#d9481f]">
                  {post.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#57534e]">
                  {post.excerpt}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2 font-mono text-xs text-[#78716c]">
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                <ArrowUpRight className="h-4 w-4 text-[#141312] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
