import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { formatPostDate, getAllPosts, getPostBySlug } from "@/lib/blog";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Not Found" };

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl px-5 pb-24 pt-14 sm:px-6">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-xs text-neutral-500 transition-colors hover:text-[#0a0a0a]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>All articles</span>
      </Link>

      <header className="mt-8 border-b border-black/[0.06] pb-8">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-neutral-400">
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          <span>·</span>
          <span>{post.readingTimeMinutes} min read</span>
        </div>

        <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.03em] text-[#0a0a0a] sm:text-4xl">
          {post.title}
        </h1>

        <p className="mt-3 text-base leading-relaxed text-neutral-500">
          {post.description}
        </p>
      </header>

      <div
        className="prose-article mt-10"
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />

      <div className="mt-16 border-t border-black/[0.06] pt-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0070f3] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to all writing</span>
        </Link>
      </div>
    </article>
  );
}
