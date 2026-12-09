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
      setFeedback("Message sent. I'll get back to you within 24 hours.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Reach out via email or WhatsApp.");
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-5 pb-24 pt-12 sm:px-6 lg:px-8"
    >
      <div className="rounded-3xl border border-black/[0.06] bg-[#f5f5f7] p-7 sm:p-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#0a0a0a] sm:text-4xl">
              Have a project that needs to ship?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-500">
              Send a quick brief about what you&apos;re building or handing
              over. Straight to scope and timeline.
            </p>

            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={copyEmail}
                className="flex w-full items-center justify-between rounded-xl border border-black/[0.08] bg-white px-4 py-3 text-left transition-colors hover:border-black/20"
              >
                <span className="truncate font-mono text-xs text-[#0a0a0a]">
                  {SITE.email}
                </span>
                <span className="ml-2 inline-flex shrink-0 items-center gap-1 text-xs text-neutral-500">
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#0070f3]" />
                      <span className="text-[#0070f3]">Copied</span>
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
                className="flex w-full items-center justify-between rounded-xl border border-black/[0.08] bg-white px-4 py-3 text-xs font-medium text-[#0a0a0a] transition-colors hover:border-black/20"
              >
                <span>WhatsApp · {SITE.phone}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-neutral-500" />
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-5 text-xs text-neutral-500">
              <a
                href={SITE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0a0a0a]"
              >
                GitHub ↗
              </a>
              <a
                href={SITE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0a0a0a]"
              >
                LinkedIn ↗
              </a>
              <a
                href={SITE.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0a0a0a]"
              >
                X / Twitter ↗
              </a>
              <a href={SITE.resumeUrl} download className="hover:text-[#0a0a0a]">
                Resume PDF ↓
              </a>
            </div>
          </div>

          {/* Right: Crisp White Inputs */}
          <form onSubmit={handleSubmit} className="space-y-5 lg:col-span-7">
            <div>
              <span className="block text-xs font-medium text-neutral-600">
                What do you need help with?
              </span>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {INQUIRY_TYPES.map((type) => {
                  const selected = inquiryType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setInquiryType(type)}
                      className={cn(
                        "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                        selected
                          ? "border-[#0a0a0a] bg-[#0a0a0a] text-white"
                          : "border-black/[0.08] bg-white text-neutral-600 hover:border-black/25 hover:text-[#0a0a0a]"
                      )}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="block text-xs font-medium text-neutral-600">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className="mt-1.5 w-full rounded-xl border border-black/[0.08] bg-white px-4 py-2.5 text-sm text-[#0a0a0a] placeholder:text-neutral-400 focus:border-[#0070f3] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-medium text-neutral-600">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@company.com"
                  className="mt-1.5 w-full rounded-xl border border-black/[0.08] bg-white px-4 py-2.5 text-sm text-[#0a0a0a] placeholder:text-neutral-400 focus:border-[#0070f3] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-medium text-neutral-600">
                Project brief
              </label>
              <textarea
                id="message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me what you're building or taking over, current status, and timeline..."
                className="mt-1.5 w-full resize-none rounded-xl border border-black/[0.08] bg-white px-4 py-2.5 text-sm text-[#0a0a0a] placeholder:text-neutral-400 focus:border-[#0070f3] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center gap-2 rounded-full bg-[#0a0a0a] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 disabled:opacity-60"
              >
                <span>{status === "sending" ? "Sending..." : "Send Inquiry"}</span>
              </button>

              {feedback && (
                <p
                  className={cn(
                    "text-xs",
                    status === "error" ? "text-red-600" : "text-neutral-600"
                  )}
                >
                  {feedback}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
