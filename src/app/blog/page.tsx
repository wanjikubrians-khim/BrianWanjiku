import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock, Rss } from "lucide-react";
import { formatPostDate, getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Engineering notes, machine learning lessons, and practical thoughts on shipping software.",
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto max-w-4xl px-4 pb-24 pt-16 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs text-zinc-400 transition-colors hover:text-white"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to home</span>
      </Link>

      <div className="mt-6 flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            Writing
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Notes on Engineering &amp; Data
          </h1>
          <p className="mt-2 max-w-xl text-sm text-zinc-400">
            Honest field notes on shipping ML models, dependable tools, and building
            full-stack products.
          </p>
        </div>

        <a
          href="/rss.xml"
          className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-white/[0.16] hover:text-white"
        >
          <Rss className="h-3.5 w-3.5 text-emerald-400" />
          <span>RSS Feed</span>
        </a>
      </div>

      <div className="mt-8 space-y-4">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group block rounded-2xl border border-white/[0.08] bg-[#111114] p-6 transition-all hover:border-white/[0.16] hover:bg-[#141418]"
          >
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-zinc-500">
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {post.readingTimeMinutes} min read
              </span>
            </div>

            <h2 className="mt-3 text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-emerald-300">
              {post.title}
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              {post.excerpt}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/[0.06]">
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
                Read article <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
