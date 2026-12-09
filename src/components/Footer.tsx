import Link from "next/link";
import { SITE } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#141312]/12 bg-[#f4f1ea]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 text-xs text-[#57534e] sm:flex-row sm:px-8 lg:px-12">
        <p>
          © {year} {SITE.name} · {SITE.location}
        </p>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={SITE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#141312]"
          >
            GitHub
          </a>
          <a
            href={SITE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#141312]"
          >
            LinkedIn
          </a>
          <Link href="/blog" className="transition-colors hover:text-[#141312]">
            Writing
          </Link>
          <a href="/rss.xml" className="transition-colors hover:text-[#141312]">
            RSS
          </a>
        </div>
      </div>
    </footer>
  );
}
