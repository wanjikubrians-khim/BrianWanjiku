import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkHtml from "remark-html";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export interface BlogPostMeta {
  slug: string;
  title: string;
  date: string;
  description: string;
  excerpt: string;
  tags: string[];
  readingTimeMinutes: number;
}

export interface BlogPost extends BlogPostMeta {
  contentHtml: string;
}

function estimateReadingTime(text: string): number {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export function getAllPosts(): BlogPostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) return [];

  const files = fs.readdirSync(BLOG_DIR).filter((file) => file.endsWith(".md"));

  const posts = files.map((filename) => {
    const filePath = path.join(BLOG_DIR, filename);
    const raw = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(raw);

    const slug = (data.slug as string) || filename.replace(/\.md$/, "");

    return {
      slug,
      title: (data.title as string) || slug,
      date: (data.date as string) || "2026-01-01",
      description: (data.description as string) || "",
      excerpt: (data.excerpt as string) || (data.description as string) || "",
      tags: Array.isArray(data.tags) ? (data.tags as string[]) : [],
      readingTimeMinutes:
        typeof data.reading_time_minutes === "number"
          ? data.reading_time_minutes
          : estimateReadingTime(content),
    };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  if (!fs.existsSync(BLOG_DIR)) return null;

  const files = fs.readdirSync(BLOG_DIR).filter((file) => file.endsWith(".md"));

  for (const filename of files) {
    const filePath = path.join(BLOG_DIR, filename);
    const raw = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(raw);
    const fileSlug = (data.slug as string) || filename.replace(/\.md$/, "");

    if (fileSlug === slug) {
      const processed = await remark()
        .use(remarkGfm)
        .use(remarkHtml, { sanitize: false })
        .process(content);

      return {
        slug: fileSlug,
        title: (data.title as string) || fileSlug,
        date: (data.date as string) || "2026-01-01",
        description: (data.description as string) || "",
        excerpt: (data.excerpt as string) || (data.description as string) || "",
        tags: Array.isArray(data.tags) ? (data.tags as string[]) : [],
        readingTimeMinutes:
          typeof data.reading_time_minutes === "number"
            ? data.reading_time_minutes
            : estimateReadingTime(content),
        contentHtml: processed.toString(),
      };
    }
  }

  return null;
}

export function formatPostDate(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}
