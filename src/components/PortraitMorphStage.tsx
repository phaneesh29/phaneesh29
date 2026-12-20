"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export type ArtView = "scene" | "portrait";

interface PortraitMorphStageProps {
  view: ArtView;
  onViewChange: (view: ArtView) => void;
}

export function PortraitMorphStage({ view, onViewChange }: PortraitMorphStageProps) {
  const src = view === "scene" ? "/images/sakura-day.jpg" : "/images/anime-avatar.jpg";
  const alt =
    view === "scene"
      ? "Illustration of Sreephaneesha coding under a cherry blossom tree"
      : "Minimal anime portrait of Sreephaneesha";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-[390px] mx-auto lg:ml-auto lg:mr-0"
    >
      {/* Subtle animated framed card */}
      <motion.div
        whileHover={{ y: -5, rotate: -0.4 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
        className="group relative aspect-[3/4] w-full overflow-hidden border border-border hover:border-accent/45 bg-surface shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_18px_36px_-18px_rgba(126,31,47,0.22)] transition-[border-color,box-shadow] duration-500"
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={view}
            src={src}
            alt={alt}
            initial={{ opacity: 0.2, scale: 1.035 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.2, scale: 0.99 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            draggable={false}
          />
        </AnimatePresence>

        {/* Quiet corner sheen on hover */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/0 to-white/15 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </motion.div>

      {/* Minimal 2-option toggle */}
      <div className="mt-3 flex items-center justify-between">
        <div className="inline-flex border border-border bg-surface">
          {(
            [
              { id: "scene", label: "Scene" },
              { id: "portrait", label: "Portrait" },
            ] as const
          ).map((item) => {
            const active = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onViewChange(item.id)}
                className={cn(
                  "relative px-4 py-2 min-h-[38px] text-[11px] font-mono uppercase tracking-[0.08em] transition-colors cursor-pointer",
                  active ? "text-bg" : "text-ink-muted hover:text-ink"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="art-view-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 bg-ink"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>
        <span className="text-[11px] font-mono text-ink-muted">Bengaluru</span>
      </div>
    </motion.div>
  );
}
