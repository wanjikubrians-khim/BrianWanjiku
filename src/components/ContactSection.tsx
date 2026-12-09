"use client";

import { useState } from "react";
import { Check, Copy, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { SITE } from "@/data/portfolio";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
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
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Something went wrong. Please email me directly.");
        return;
      }

      setStatus("sent");
      setFeedback(data.message || "Message received! I will get back to you shortly.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Feel free to reach out via email or WhatsApp.");
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 pb-24 pt-16 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111114] p-6 sm:p-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
                06 / Contact
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Let&apos;s build something meaningful.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Open to full-stack product builds, AI agent workflows, data science
                consulting, and technical collaborations.
              </p>

              <div className="mt-7 space-y-3">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="flex w-full items-center justify-between rounded-xl border border-white/[0.08] bg-zinc-950/70 px-4 py-3 text-left text-sm text-zinc-200 transition-colors hover:border-white/[0.16]"
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <Mail className="h-4 w-4 shrink-0 text-emerald-400" />
                    <span className="truncate font-mono text-xs sm:text-sm">
                      {SITE.email}
                    </span>
                  </span>
                  <span className="ml-2 inline-flex shrink-0 items-center gap-1 font-mono text-xs text-zinc-400">
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied</span>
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
                  className="flex w-full items-center justify-between rounded-xl border border-emerald-500/20 bg-emerald-500/[0.07] px-4 py-3 text-sm text-emerald-300 transition-colors hover:border-emerald-400/40 hover:bg-emerald-500/[0.12]"
                >
                  <span className="flex items-center gap-2.5">
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>WhatsApp · {SITE.phone}</span>
                  </span>
                  <span className="font-mono text-xs">Chat →</span>
                </a>

                <div className="flex items-center gap-2.5 px-1 pt-1 text-xs text-zinc-500">
                  <MapPin className="h-3.5 w-3.5 text-zinc-400" />
                  <span>{SITE.location} · Remote worldwide</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-xs text-zinc-400">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full rounded-xl border border-white/[0.08] bg-zinc-950/80 px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-500/50 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-1.5 block text-xs text-zinc-400">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@company.com"
                  className="w-full rounded-xl border border-white/[0.08] bg-zinc-950/80 px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-500/50 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-1.5 block text-xs text-zinc-400">
                Project or inquiry details
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about what you're building, timeline, or how I can help..."
                className="w-full resize-none rounded-xl border border-white/[0.08] bg-zinc-950/80 px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-500/50 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200 disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>{status === "sending" ? "Sending..." : "Send Message"}</span>
              </button>

              {feedback && (
                <p
                  className={`text-xs ${
                    status === "error" ? "text-rose-400" : "text-emerald-400"
                  }`}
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
