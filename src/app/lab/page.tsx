import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { LAB_EXPERIMENTS, LAB_EXPLORATIONS, PROFILE } from "@/data/portfolio";
import { GitHubIcon } from "@/components/BrandIcons";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Lab — Sreephaneesha Kanugovi",
  description:
    "Small experiments, weekend builds, home lab notes, and systems explorations by Sreephaneesha Kanugovi.",
};

export default function LabPage() {
  return (
    <div className="min-h-screen bg-bg text-ink flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-ink focus:text-bg focus:px-4 focus:py-2 focus:text-xs focus:font-mono"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 bg-bg/90 backdrop-blur-md border-b border-border">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 min-h-[44px] py-1">
            <span className="w-8 h-8 border border-border overflow-hidden bg-surface shrink-0">
              <img
                src="/images/favico.ico"
                alt=""
                aria-hidden="true"
                className="w-full h-full object-contain"
              />
            </span>
            <span className="text-sm font-medium tracking-tight text-ink">
              {PROFILE.shortName}
            </span>
          </Link>

          <nav className="flex items-center gap-4 sm:gap-7" aria-label="Primary">
            <Link
              href="/#work"
              className="text-xs tracking-[0.06em] uppercase text-ink-secondary hover:text-ink transition-colors px-2 py-2.5 min-h-[36px] inline-flex items-center"
            >
              Work
            </Link>
            <Link
              href="/lab"
              aria-current="page"
              className="text-xs tracking-[0.06em] uppercase text-accent font-medium px-2 py-2.5 min-h-[36px] min-w-[40px] inline-flex items-center justify-center"
            >
              Lab
            </Link>
            <Link
              href="/#contact"
              className="hidden sm:inline-flex items-center text-xs tracking-[0.06em] uppercase text-ink-secondary hover:text-ink transition-colors px-2 py-2.5 min-h-[36px]"
            >
              Contact
            </Link>
          </nav>
        </div>
      </header>

      <main id="main-content" className="flex-1 px-5 sm:px-8 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-20">
          {/* Header */}
          <div className="max-w-2xl">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-ink-muted hover:text-ink transition-colors mb-8 min-h-[36px]"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back home
            </Link>

            <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-accent mb-2">
              Playground
            </p>
            <h1 className="text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.06] tracking-[-0.03em] font-medium text-ink">
              Lab &amp;{" "}
              <span className="font-serif italic text-[1.12em] font-normal text-accent">
                experiments.
              </span>
            </h1>
            <p className="mt-5 text-sm sm:text-base text-ink-secondary leading-relaxed">
              Smaller builds, hackathon prototypes, and ongoing infrastructure experiments that sit outside my main six projects.
            </p>
          </div>

          {/* Experiments */}
          <section aria-labelledby="experiments-heading">
            <div className="flex items-baseline justify-between mb-8 border-b border-border pb-3">
              <h2 id="experiments-heading" className="text-lg font-medium text-ink">
                Experiments &amp; Prototypes
              </h2>
              <span className="text-xs font-mono text-ink-muted">
                01 — 0{LAB_EXPERIMENTS.length}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {LAB_EXPERIMENTS.map((item, idx) => (
                <article
                  key={item.id}
                  className="border border-border bg-surface p-6 flex flex-col justify-between transition-all duration-300 hover:border-accent/50 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-ink-muted mb-3">
                      <span>
                        0{idx + 1} · {item.status}
                      </span>
                      <span>{item.year}</span>
                    </div>

                    <h3 className="text-xl font-medium text-ink">{item.title}</h3>
                    <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                      {item.summary}
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {item.notes.map((note) => (
                        <li key={note} className="text-xs text-ink-secondary flex gap-2 leading-relaxed">
                          <span className="text-accent" aria-hidden="true">—</span>
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-border flex items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-x-3 gap-y-1">
                      {item.tech.map((t) => (
                        <span key={t} className="text-[11px] font-mono text-ink-muted">
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      {item.github && (
                        <a
                          href={item.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${item.title} source code on GitHub`}
                          className="inline-flex items-center justify-center gap-1 text-xs font-mono text-ink-secondary hover:text-ink transition-colors px-2 min-h-[36px]"
                        >
                          <GitHubIcon className="w-3.5 h-3.5" /> Code
                        </a>
                      )}
                      {item.live && (
                        <a
                          href={item.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${item.title} live app`}
                          className="inline-flex items-center justify-center gap-0.5 text-xs font-mono text-accent hover:underline underline-offset-4 px-2 min-h-[36px]"
                        >
                          Live <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Currently Exploring / Home Lab */}
          <section aria-labelledby="exploring-heading">
            <h2 id="exploring-heading" className="text-lg font-medium text-ink mb-6">
              Currently Exploring
            </h2>
            <div className="divide-y divide-border border-y border-border">
              {LAB_EXPLORATIONS.map((exp) => (
                <div
                  key={exp.title}
                  className="py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
                >
                  <div className="md:col-span-4">
                    <p className="text-sm font-medium text-ink">{exp.title}</p>
                    <p className="text-[11px] font-mono uppercase tracking-[0.08em] text-accent mt-0.5">
                      {exp.tag}
                    </p>
                  </div>
                  <p className="md:col-span-8 text-sm text-ink-secondary leading-relaxed">
                    {exp.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
