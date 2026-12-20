"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { PortraitMorphStage, ArtView } from "./PortraitMorphStage";

interface HeroProps {
  artView: ArtView;
  onArtViewChange: (v: ArtView) => void;
}

export function Hero({ artView, onArtViewChange }: HeroProps) {
  return (
    <section id="top" className="pt-14 sm:pt-20 pb-20 sm:pb-28 px-5 sm:px-8">
      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left column */}
        <div className="lg:col-span-7 min-w-0">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-ink-muted mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-live" />
            <span>{PROFILE.availability}</span>
          </div>

          <h1 className="text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[1.03] tracking-[-0.035em] font-medium text-ink">
            {PROFILE.name}
            <span className="block mt-2 text-ink-secondary font-normal text-[0.72em] leading-[1.15]">
              AI &amp; full-stack{" "}
              <span className="font-serif italic text-[1.18em] text-accent">
                systems.
              </span>
            </span>
          </h1>

          <p className="mt-6 text-base text-ink-secondary max-w-md leading-relaxed">
            CS (AI &amp; ML) student at PES University building RAG pipelines, autonomous agents, and real-time web products.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 px-5 py-3 bg-ink text-bg text-xs uppercase tracking-[0.1em] font-medium hover:bg-accent transition-colors"
            >
              View Work <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3 border border-border-strong text-ink text-xs uppercase tracking-[0.1em] font-medium hover:border-ink transition-colors"
            >
              Contact
            </a>
          </div>

          {/* Quiet key facts */}
          <div className="mt-12 pt-6 border-t border-border flex flex-wrap items-center gap-x-10 gap-y-4">
            <div>
              <p className="text-lg font-medium text-ink tabular-nums">33</p>
              <p className="text-[11px] font-mono text-ink-muted uppercase tracking-[0.08em]">
                Repositories
              </p>
            </div>
            <div>
              <p className="text-lg font-medium text-ink">PES &apos;27</p>
              <p className="text-[11px] font-mono text-ink-muted uppercase tracking-[0.08em]">
                B.Tech AI &amp; ML
              </p>
            </div>
            <div className="flex items-center gap-3 ml-0 sm:ml-auto">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2 border border-border text-ink-secondary hover:text-ink hover:border-ink transition-colors"
              >
                <GitHubIcon className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2 border border-border text-ink-secondary hover:text-ink hover:border-ink transition-colors"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="lg:col-span-5">
          <PortraitMorphStage view={artView} onViewChange={onArtViewChange} />
        </div>
      </div>
    </section>
  );
}
