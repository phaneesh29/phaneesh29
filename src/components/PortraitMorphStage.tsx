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
    <div className="w-full max-w-[390px] mx-auto lg:ml-auto lg:mr-0">
      <div className="relative aspect-[3/4] w-full overflow-hidden border border-border bg-surface">
        <AnimatePresence mode="wait">
          <motion.img
            key={view}
            src={src}
            alt={alt}
            initial={{ opacity: 0.25, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.25 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full object-cover object-top"
            draggable={false}
          />
        </AnimatePresence>
      </div>

      {/* Minimal 2-option toggle */}
      <div className="mt-3 flex items-center justify-between">
        <div className="inline-flex border border-border bg-surface">
          {(
            [
              { id: "scene", label: "Scene" },
              { id: "portrait", label: "Portrait" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onViewChange(item.id)}
              className={cn(
                "px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.08em] transition-colors cursor-pointer",
                view === item.id
                  ? "bg-ink text-bg"
                  : "text-ink-muted hover:text-ink"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
        <span className="text-[11px] font-mono text-ink-muted">Bengaluru</span>
      </div>
    </div>
  );
}
