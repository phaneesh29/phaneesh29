"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { ACHIEVEMENTS, EDUCATION, EXPERIENCE, STACK } from "@/data/portfolio";

export function ArsenalAndTimeline() {
  return (
    <section id="stack" className="py-20 sm:py-24 px-5 sm:px-8 border-t border-border bg-surface-muted/40">
      <div className="mx-auto max-w-6xl space-y-16">
        {/* Experience & Recognition */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-accent mb-2">
              Experience
            </p>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-ink mb-6">
              Research
            </h2>
            <div className="space-y-5">
              {EXPERIENCE.map((item) => (
                <div key={item.role} className="border-l-2 border-accent pl-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-medium text-ink">{item.role}</p>
                    <span className="text-[11px] font-mono text-ink-muted">{item.period}</span>
                  </div>
                  <p className="text-xs font-mono text-ink-muted mt-0.5">
                    {item.org} · {item.location}
                  </p>
                  <p className="text-sm text-ink-secondary mt-2 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-accent mb-2">
              Recognition
            </p>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-ink mb-6">
              Awards
            </h2>
            <div className="space-y-5">
              {ACHIEVEMENTS.map((award) => (
                <div key={award.title} className="border-l-2 border-border-strong pl-4">
                  <p className="text-sm font-medium text-ink">{award.title}</p>
                  <p className="text-xs font-mono text-ink-muted mt-0.5">{award.event}</p>
                  <p className="text-sm text-ink-secondary mt-2 leading-relaxed">
                    {award.summary}
                  </p>
                  {award.github && (
                    <a
                      href={award.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-[11px] font-mono text-accent hover:underline underline-offset-4"
                    >
                      CircuitMind repo <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Minimal horizontal stack ledger */}
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-accent mb-2">
            Capabilities
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-ink mb-6">
            Stack
          </h2>

          <div className="divide-y divide-border border-y border-border">
            {STACK.map((row) => (
              <div
                key={row.group}
                className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-6 items-baseline"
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

        {/* Education */}
        <div>
          <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-ink-muted mb-4">
            Education
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {EDUCATION.map((edu) => (
              <div key={edu.school} className="border-t border-border pt-3">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-sm font-medium text-ink">{edu.school}</p>
                  <span className="text-[11px] font-mono text-ink-muted">{edu.period}</span>
                </div>
                <p className="text-xs text-ink-secondary mt-1">
                  {edu.detail} · {edu.location} · {edu.meta}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
