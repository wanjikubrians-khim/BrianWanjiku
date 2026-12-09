"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Check,
  Copy,
  FileDown,
  FolderGit2,
  Home,
  Mail,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { PROJECTS, SITE } from "@/data/portfolio";

interface CommandAction {
  id: string;
  label: string;
  group: "Navigation" | "Actions" | "Projects";
  keywords: string;
  icon: React.ReactNode;
  run: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };

    const onCustomOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, []);

  const actions = useMemo<CommandAction[]>(() => {
    const navigate = (href: string) => {
      setOpen(false);
      setQuery("");
      router.push(href);
    };

    const openExternal = (url: string) => {
      setOpen(false);
      setQuery("");
      window.open(url, "_blank", "noopener,noreferrer");
    };

    return [
      {
        id: "nav-home",
        label: "Go to Home",
        group: "Navigation",
        keywords: "home top start hero",
        icon: <Home className="h-4 w-4 text-zinc-400" />,
        run: () => navigate("/"),
      },
      {
        id: "nav-work",
        label: "Selected Work & Projects",
        group: "Navigation",
        keywords: "work projects portfolio apps",
        icon: <FolderGit2 className="h-4 w-4 text-zinc-400" />,
        run: () => navigate("/#work"),
      },
      {
        id: "nav-experience",
        label: "Experience & Organizations",
        group: "Navigation",
        keywords: "experience career khim-tech nssf",
        icon: <Briefcase className="h-4 w-4 text-zinc-400" />,
        run: () => navigate("/#experience"),
      },
      {
        id: "nav-blog",
        label: "Engineering Writing & Blog",
        group: "Navigation",
        keywords: "blog writing articles essays ml",
        icon: <BookOpen className="h-4 w-4 text-zinc-400" />,
        run: () => navigate("/blog"),
      },
      {
        id: "nav-contact",
        label: "Get in Touch",
        group: "Navigation",
        keywords: "contact email whatsapp hire",
        icon: <Mail className="h-4 w-4 text-zinc-400" />,
        run: () => navigate("/#contact"),
      },
      {
        id: "act-copy-email",
        label: copied ? "Email Copied!" : `Copy Email (${SITE.email})`,
        group: "Actions",
        keywords: "copy email mail contact",
        icon: copied ? (
          <Check className="h-4 w-4 text-emerald-400" />
        ) : (
          <Copy className="h-4 w-4 text-zinc-400" />
        ),
        run: () => {
          navigator.clipboard?.writeText(SITE.email);
          setCopied(true);
          setTimeout(() => {
            setCopied(false);
            setOpen(false);
          }, 900);
        },
      },
      {
        id: "act-resume",
        label: "Download Resume (PDF)",
        group: "Actions",
        keywords: "resume cv pdf download",
        icon: <FileDown className="h-4 w-4 text-zinc-400" />,
        run: () => {
          const link = document.createElement("a");
          link.href = SITE.resumeUrl;
          link.download = "Brian_Wanjiku_Resume.pdf";
          link.click();
          setOpen(false);
        },
      },
      {
        id: "act-github",
        label: "Open GitHub (@wanjikubrians-khim)",
        group: "Actions",
        keywords: "github repos code open source",
        icon: <ArrowUpRight className="h-4 w-4 text-zinc-400" />,
        run: () => openExternal(SITE.socials.github),
      },
      {
        id: "act-whatsapp",
        label: "Chat on WhatsApp",
        group: "Actions",
        keywords: "whatsapp phone message",
        icon: <ArrowUpRight className="h-4 w-4 text-zinc-400" />,
        run: () => openExternal(SITE.socials.whatsapp),
      },
      ...PROJECTS.slice(0, 6).map((project) => ({
        id: `proj-${project.slug}`,
        label: `${project.title} — ${project.tagline}`,
        group: "Projects" as const,
        keywords: `${project.title} ${project.tech.join(" ")} ${project.category}`.toLowerCase(),
        icon: <Sparkles className="h-4 w-4 text-emerald-400" />,
        run: () => {
          if (project.liveUrl) {
            openExternal(project.liveUrl);
          } else if (project.githubUrl) {
            openExternal(project.githubUrl);
          } else {
            navigate("/#work");
          }
        },
      })),
    ];
  }, [copied, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  if (!open) return null;

  const groups: CommandAction["group"][] = ["Navigation", "Actions", "Projects"];

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[14vh] backdrop-blur-sm"
      onClick={() => setOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/[0.1] bg-[#111114] shadow-2xl shadow-black/80"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-zinc-500" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, section, or project..."
            className="w-full bg-transparent text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-md p-1 text-zinc-500 hover:bg-white/[0.06] hover:text-zinc-300"
            aria-label="Close command palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[360px] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-10 text-center text-sm text-zinc-500">
              No matching commands found.
            </p>
          ) : (
            groups.map((group) => {
              const items = filtered.filter((item) => item.group === group);
              if (items.length === 0) return null;
              return (
                <div key={group} className="mb-2 last:mb-0">
                  <div className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    {group}
                  </div>
                  {items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.run}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white"
                    >
                      <span className="shrink-0">{item.icon}</span>
                      <span className="truncate">{item.label}</span>
                    </button>
                  ))}
                </div>
              );
            })
          )}
        </div>

        {/* Footer hint */}
        <div className="flex items-center justify-between border-t border-white/[0.06] bg-zinc-950/60 px-4 py-2 font-mono text-[11px] text-zinc-500">
          <span>Navigate Brian Wanjiku&apos;s portfolio</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
