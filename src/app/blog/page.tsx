import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { formatPostDate, getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Field notes on shipping machine learning systems, dependable engineering tools, and building products.",
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto max-w-4xl px-5 pb-24 pt-14 sm:px-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#57534e] transition-colors hover:text-[#141312]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Home</span>
      </Link>

      <div className="mt-8 flex flex-col justify-between gap-4 border-b border-[#141312]/15 pb-8 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-4xl font-medium tracking-[-0.03em] text-[#141312] sm:text-5xl">
            Field{" "}
            <span className="font-serif font-normal italic text-[#d9481f]">
              notes
            </span>
          </h1>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#57534e]">
            Honest notes on shipping machine learning systems, choosing boring
            tools that last, and building software.
          </p>
        </div>

        <a
          href="/rss.xml"
          className="font-mono text-xs uppercase tracking-wider text-[#57534e] underline decoration-[#141312]/30 underline-offset-4 hover:text-[#141312]"
        >
          RSS Feed ↗
        </a>
      </div>

      <div className="divide-y divide-[#141312]/12">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group block py-8"
          >
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#78716c]">
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              <span>·</span>
              <span>{post.readingTimeMinutes} min read</span>
            </div>

            <div className="mt-2.5 flex items-baseline justify-between gap-4">
              <h2 className="text-2xl font-medium tracking-tight text-[#141312] transition-colors group-hover:text-[#d9481f]">
                {post.title}
              </h2>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-[#57534e] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#d9481f]" />
            </div>

            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#57534e]">
              {post.excerpt}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
