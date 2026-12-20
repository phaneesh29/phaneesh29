"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { ARCHIVE, PROJECTS, ProjectItem } from "@/data/portfolio";
import { GitHubIcon } from "./BrandIcons";
import { cn } from "@/lib/utils";

const FILTERS = ["All", "AI", "Full-Stack", "Real-Time"] as const;

export function ProjectsSection() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const filteredArchive = useMemo(
    () => (filter === "All" ? ARCHIVE : ARCHIVE.filter((r) => r.category === filter)),
    [filter]
  );

  return (
    <>
      <section id="work" className="py-20 sm:py-24 px-5 sm:px-8 border-t border-border">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-accent mb-2">
                Selected Work
              </p>
              <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-ink">
                Projects
              </h2>
            </div>
            <span className="hidden sm:inline text-xs font-mono text-ink-muted">
              01 — 06
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
            {PROJECTS.map((project, idx) => (
              <article
                key={project.id}
                className="group border-t border-border-strong pt-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-ink-muted mb-3">
                    <span>
                      0{idx + 1} · {project.category}
                    </span>
                    <span>{project.year}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="text-left w-full cursor-pointer"
                  >
                    <h3 className="text-xl font-medium tracking-tight text-ink group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                      {project.summary}
                    </p>
                  </button>
                </div>

                <div className="mt-5 flex items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono text-ink-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub`}
                      className="text-ink-muted hover:text-ink transition-colors"
                    >
                      <GitHubIcon className="w-4 h-4" />
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live`}
                        className="text-ink-muted hover:text-accent transition-colors"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Quiet Archive Ledger */}
          <div className="mt-24 pt-12 border-t border-border">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <h3 className="text-lg font-medium text-ink">Archive</h3>
              <div className="flex flex-wrap gap-1.5">
                {FILTERS.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilter(cat)}
                    className={cn(
                      "px-3 py-1 text-[11px] font-mono border transition-colors cursor-pointer",
                      filter === cat
                        ? "bg-ink text-bg border-ink"
                        : "bg-surface text-ink-secondary border-border hover:border-ink"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-border border-y border-border">
              {filteredArchive.map((repo) => (
                <div
                  key={repo.name}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 min-w-0">
                    <span className="text-sm font-medium text-ink shrink-0">
                      {repo.name}
                    </span>
                    <span className="text-xs text-ink-muted truncate">
                      {repo.summary}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 shrink-0 text-[11px] font-mono text-ink-muted">
                    <span>{repo.language}</span>
                    <a
                      href={repo.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-ink transition-colors"
                    >
                      Code
                    </a>
                    {repo.live && (
                      <a
                        href={repo.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-accent transition-colors inline-flex items-center gap-0.5"
                      >
                        Live <ArrowUpRight className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Concise Case Study Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-xs flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-surface border border-border-strong p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-accent">
                    {selected.category} · {selected.year}
                  </p>
                  <h3 className="text-2xl font-medium text-ink mt-1">
                    {selected.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close"
                  className="p-1.5 border border-border text-ink-muted hover:text-ink cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-sm text-ink-secondary leading-relaxed">
                {selected.summary}
              </p>

              <p className="mt-5 p-3 bg-surface-muted border border-border font-mono text-[11px] text-ink leading-relaxed">
                {selected.architecture}
              </p>

              <ul className="mt-5 space-y-2">
                {selected.highlights.map((h) => (
                  <li key={h} className="text-sm text-ink-secondary flex gap-2.5">
                    <span className="text-accent">—</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 pt-5 border-t border-border flex items-center gap-3">
                <a
                  href={selected.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-ink text-bg text-xs uppercase tracking-[0.1em] hover:bg-accent transition-colors"
                >
                  <GitHubIcon className="w-3.5 h-3.5" /> Source
                </a>
                {selected.live && (
                  <a
                    href={selected.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 border border-border-strong text-ink text-xs uppercase tracking-[0.1em] hover:border-ink transition-colors"
                  >
                    Live <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
