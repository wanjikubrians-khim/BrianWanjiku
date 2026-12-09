import Link from "next/link";
import { SITE } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-black/[0.06] bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-xs text-neutral-500 sm:flex-row sm:px-6 lg:px-8">
        <p>
          © {year} {SITE.name} · {SITE.location}
        </p>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={SITE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#0a0a0a]"
          >
            GitHub
          </a>
          <a
            href={SITE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#0a0a0a]"
          >
            LinkedIn
          </a>
          <Link href="/blog" className="transition-colors hover:text-[#0a0a0a]">
            Writing
          </Link>
          <a href="/rss.xml" className="transition-colors hover:text-[#0a0a0a]">
            RSS
          </a>
        </div>
      </div>
    </footer>
  );
}
