"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { SITE } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const INQUIRY_TYPES = [
  "New Product Build",
  "Project Takeover",
  "Data / AI System",
  "Consulting / Role",
];

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const copyEmail = () => {
    navigator.clipboard?.writeText(SITE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          message: `[${inquiryType}]\n\n${message}`,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Something went wrong. Please email me directly.");
        return;
      }

      setStatus("sent");
      setFeedback("Sent. I'll reply within 24 hours.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Reach out directly via email or WhatsApp.");
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl border-t border-[#141312]/12 px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
        {/* Left: Bold Headline & Direct Channels */}
        <div className="lg:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#57534e]">
            Start a Conversation
          </p>
          <h2 className="mt-4 text-4xl font-medium leading-[1.05] tracking-[-0.03em] text-[#141312] sm:text-5xl">
            Have a project that needs to{" "}
            <span className="font-serif font-normal italic text-[#d9481f]">
              ship?
            </span>
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-[#57534e]">
            Send a brief about what you&apos;re building or what needs rescuing.
            No sales deck — straight to technical scope and timeline.
          </p>

          <div className="mt-10 space-y-4 border-t border-[#141312]/12 pt-8">
            <button
              type="button"
              onClick={copyEmail}
              className="group flex w-full items-center justify-between border-b border-[#141312]/15 pb-3 text-left transition-colors hover:border-[#141312]"
            >
              <span className="font-mono text-sm text-[#141312]">{SITE.email}</span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#57534e] group-hover:text-[#141312]">
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#d9481f]" />
                    <span className="text-[#d9481f]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </span>
            </button>

            <a
              href={SITE.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between border-b border-[#141312]/15 pb-3 text-sm text-[#141312] transition-colors hover:border-[#d9481f] hover:text-[#d9481f]"
            >
              <span>WhatsApp · {SITE.phone}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <div className="flex flex-wrap gap-6 pt-2 text-xs text-[#57534e]">
              <a
                href={SITE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#141312]"
              >
                GitHub ↗
              </a>
              <a
                href={SITE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#141312]"
              >
                LinkedIn ↗
              </a>
              <a
                href={SITE.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#141312]"
              >
                X / Twitter ↗
              </a>
              <a
                href={SITE.resumeUrl}
                download
                className="transition-colors hover:text-[#141312]"
              >
                Resume PDF ↓
              </a>
            </div>
          </div>
        </div>

        {/* Right: Minimalist Editorial Form */}
        <form onSubmit={handleSubmit} className="space-y-8 lg:col-span-7 lg:pl-8">
          {/* Scope Selector */}
          <div>
            <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#57534e]">
              What do you need help with?
            </span>
            <div className="mt-3 flex flex-wrap gap-2">
              {INQUIRY_TYPES.map((type) => {
                const selected = inquiryType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setInquiryType(type)}
                    className={cn(
                      "rounded-sm border px-3.5 py-2 text-xs font-medium transition-colors",
                      selected
                        ? "border-[#141312] bg-[#141312] text-[#f4f1ea]"
                        : "border-[#141312]/20 text-[#57534e] hover:border-[#141312] hover:text-[#141312]"
                    )}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div>
              <label
                htmlFor="name"
                className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#57534e]"
              >
                Your Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                className="mt-2 w-full border-b border-[#141312]/25 bg-transparent pb-2.5 text-sm text-[#141312] placeholder:text-[#a8a29e] focus:border-[#d9481f] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#57534e]"
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jane@company.com"
                className="mt-2 w-full border-b border-[#141312]/25 bg-transparent pb-2.5 text-sm text-[#141312] placeholder:text-[#a8a29e] focus:border-[#d9481f] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="message"
              className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#57534e]"
            >
              Project Brief
            </label>
            <textarea
              id="message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="What are we building or taking over, what's the current state, and what's your target timeline?"
              className="mt-2 w-full resize-none border-b border-[#141312]/25 bg-transparent pb-2.5 text-sm text-[#141312] placeholder:text-[#a8a29e] focus:border-[#d9481f] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-2">
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-2 rounded-sm bg-[#141312] px-7 py-3.5 text-sm font-medium text-[#f4f1ea] transition-colors hover:bg-[#d9481f] disabled:opacity-60"
            >
              <span>{status === "sending" ? "Sending..." : "Send Inquiry"}</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>

            {feedback && (
              <p
                className={cn(
                  "text-xs",
                  status === "error" ? "text-[#b91c1c]" : "text-[#141312]"
                )}
              >
                {feedback}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
