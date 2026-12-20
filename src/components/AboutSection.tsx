import React from "react";
import { ABOUT_STORY } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-20 px-5 sm:px-8 border-t border-border bg-surface-muted/35">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-accent mb-2">
              {ABOUT_STORY.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-ink leading-[1.15]">
              {ABOUT_STORY.headline}
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-4 max-w-[56ch]">
            {ABOUT_STORY.paragraphs.map((text, idx) => (
              <p key={idx} className="text-[15px] text-ink-secondary leading-[1.68]">
                {text}
              </p>
            ))}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border grid grid-cols-1 md:grid-cols-3 gap-8">
          {ABOUT_STORY.pillars.map((pillar, idx) => (
            <div key={pillar.label}>
              <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-ink-muted mb-2">
                0{idx + 1} · {pillar.label}
              </p>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
