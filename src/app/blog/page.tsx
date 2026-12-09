import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { formatPostDate, getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Notes on shipping machine learning systems, dependable engineering tools, and building products.",
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-14 sm:px-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs text-neutral-500 transition-colors hover:text-[#0a0a0a]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Home</span>
      </Link>

      <div className="mt-8 flex flex-col justify-between gap-4 border-b border-black/[0.06] pb-8 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-semibold tracking-[-0.03em] text-[#0a0a0a] sm:text-4xl">
            Writing
          </h1>
          <p className="mt-2 max-w-lg text-sm text-neutral-500">
            Practical notes on shipping machine learning models, choosing boring
            tools that last, and building software.
          </p>
        </div>

        <a
          href="/rss.xml"
          className="text-xs font-medium text-[#0070f3] hover:underline"
        >
          RSS Feed ↗
        </a>
      </div>

      <div className="divide-y divide-black/[0.06]">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group block py-7"
          >
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-neutral-400">
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              <span>·</span>
              <span>{post.readingTimeMinutes} min read</span>
            </div>

            <div className="mt-2 flex items-baseline justify-between gap-4">
              <h2 className="text-lg font-semibold tracking-tight text-[#0a0a0a] transition-colors group-hover:text-[#0070f3]">
                {post.title}
              </h2>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-neutral-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0a0a0a]" />
            </div>

            <p className="mt-1.5 text-sm leading-relaxed text-neutral-500">
              {post.excerpt}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
