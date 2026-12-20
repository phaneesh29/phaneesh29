"use client";

import React, { useState } from "react";
import { Check, Copy, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<{ kind: "idle" | "sending" | "ok" | "err"; msg?: string }>({
    kind: "idle",
  });
  const [copied, setCopied] = useState<"email" | "phone" | null>(null);

  const copyText = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(field);
      setTimeout(() => setCopied(null), 1600);
    } catch {}
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setStatus({ kind: "ok", msg: "Message received." });
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus({ kind: "err", msg: data.error || "Unable to send." });
      }
    } catch {
      setStatus({ kind: "err", msg: "Network error." });
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 px-5 sm:px-8 border-t border-border">
      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-accent mb-2">
              Contact
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-ink">
              Let&apos;s talk.
            </h2>
            <p className="mt-3 text-sm text-ink-secondary leading-relaxed max-w-xs">
              Available for freelance MVPs, AI integrations, and engineering roles.
            </p>
          </div>

          <div className="space-y-3 pt-2 text-sm">
            <div className="flex items-center justify-between border-b border-border pb-3 gap-3">
              <a href={`mailto:${PROFILE.email}`} className="text-ink hover:text-accent transition-colors truncate">
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={() => copyText(PROFILE.email, "email")}
                aria-label="Copy email address"
                className="inline-flex items-center justify-center min-w-[36px] min-h-[36px] text-ink-muted hover:text-ink cursor-pointer shrink-0"
              >
                {copied === "email" ? <Check className="w-3.5 h-3.5 text-live" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            <div className="flex items-center justify-between border-b border-border pb-3 gap-3">
              <a href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`} className="font-mono text-ink hover:text-accent transition-colors">
                {PROFILE.phone}
              </a>
              <button
                type="button"
                onClick={() => copyText(PROFILE.phone, "phone")}
                aria-label="Copy phone number"
                className="inline-flex items-center justify-center min-w-[36px] min-h-[36px] text-ink-muted hover:text-ink cursor-pointer shrink-0"
              >
                {copied === "phone" ? <Check className="w-3.5 h-3.5 text-live" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            <div className="flex items-center gap-5 pt-2 text-xs font-mono text-ink-secondary">
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 min-h-[36px] px-1 hover:text-ink">
                GitHub <ArrowUpRight className="w-3 h-3" />
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 min-h-[36px] px-1 hover:text-ink">
                LinkedIn <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Name"
              aria-label="Name"
              className="w-full px-3.5 py-3 bg-surface border border-border focus:border-ink focus:outline-none text-sm text-ink placeholder:text-ink-muted"
            />
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="Email"
              aria-label="Email"
              className="w-full px-3.5 py-3 bg-surface border border-border focus:border-ink focus:outline-none text-sm text-ink placeholder:text-ink-muted"
            />
          </div>
          <textarea
            rows={4}
            required
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Message"
            aria-label="Message"
            className="w-full px-3.5 py-3 bg-surface border border-border focus:border-ink focus:outline-none text-sm text-ink placeholder:text-ink-muted resize-y"
          />
          <div className="flex items-center gap-4">
            <button
              type="submit"
              disabled={status.kind === "sending"}
              className="px-6 py-3 bg-ink text-bg text-xs uppercase tracking-[0.12em] font-medium hover:bg-accent transition-colors cursor-pointer disabled:opacity-60"
            >
              {status.kind === "sending" ? "Sending..." : "Send Message"}
            </button>
            {status.msg && (
              <span className={cn("text-xs font-mono", status.kind === "ok" ? "text-live" : "text-accent")}>
                {status.msg}
              </span>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
