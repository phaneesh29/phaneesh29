"use client";

import React from "react";
import { CERTIFICATIONS, EDUCATION, STACK } from "@/data/portfolio";

export function ArsenalAndTimeline() {
  return (
    <section id="stack" className="py-20 sm:py-24 px-5 sm:px-8 border-t border-border bg-surface-muted/40">
      <div className="mx-auto max-w-6xl space-y-16">
        {/* Minimal horizontal stack ledger */}
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-accent mb-2">
            Capabilities
          </p>
          <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-ink mb-10">
            Stack
          </h2>

          <div className="divide-y divide-border border-y border-border">
            {STACK.map((row) => (
              <div
                key={row.group}
                className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              >
                <span className="sm:col-span-3 text-xs font-mono uppercase tracking-[0.12em] text-ink-muted">
                  {row.group}
                </span>
                <p className="sm:col-span-9 text-sm text-ink leading-relaxed">
                  {row.items.join("  ·  ")}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Education & Certs side by side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-ink-muted mb-5">
              Education
            </h3>
            <div className="space-y-5">
              {EDUCATION.map((edu) => (
                <div key={edu.school} className="border-l-2 border-border-strong pl-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-sm font-medium text-ink">{edu.school}</p>
                    <span className="text-[11px] font-mono text-ink-muted">{edu.period}</span>
                  </div>
                  <p className="text-xs text-ink-secondary mt-1">
                    {edu.detail} · {edu.meta}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-ink-muted mb-5">
              Certifications
            </h3>
            <div className="space-y-4">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.title} className="flex items-baseline justify-between gap-4 border-b border-border pb-3">
                  <div>
                    <p className="text-sm font-medium text-ink">{cert.title}</p>
                    <p className="text-[11px] font-mono text-ink-muted">{cert.issuer}</p>
                  </div>
                  <span className="text-[11px] font-mono text-ink-muted shrink-0">{cert.year}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
