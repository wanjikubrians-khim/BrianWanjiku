import Link from "next/link";
import { SITE } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] bg-[#09090b]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-xs text-zinc-500 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <span className="font-mono text-zinc-300">BW</span>
          <span>·</span>
          <span>
            © {year} {SITE.name}. Built with Next.js &amp; TypeScript.
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href={SITE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-zinc-200"
          >
            GitHub
          </a>
          <a
            href={SITE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-zinc-200"
          >
            LinkedIn
          </a>
          <a
            href={SITE.socials.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-zinc-200"
          >
            X / Twitter
          </a>
          <Link href="/blog" className="transition-colors hover:text-zinc-200">
            Blog
          </Link>
          <a href="/rss.xml" className="transition-colors hover:text-zinc-200">
            RSS
          </a>
        </div>
      </div>
    </footer>
  );
}
