"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Search, ArrowUpRight, Copy, X } from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/portfolio";
import { ArtView } from "./PortraitMorphStage";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSetArtView: (view: ArtView) => void;
}

export function CommandPalette({ open, onClose, onSetArtView }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  const items = useMemo(() => {
    const jump = (href: string) => () => {
      onClose();
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    };

    const all = [
      { id: "work", label: "Projects", meta: "Section", icon: <ArrowUpRight className="w-3.5 h-3.5" />, action: jump("#work") },
      { id: "about", label: "About", meta: "Section", icon: <ArrowUpRight className="w-3.5 h-3.5" />, action: jump("#about") },
      { id: "lab", label: "Lab & Experiments", meta: "Page", icon: <ArrowUpRight className="w-3.5 h-3.5" />, action: () => { onClose(); router.push("/lab"); } },
      { id: "activity", label: "GitHub Activity", meta: "Section", icon: <ArrowUpRight className="w-3.5 h-3.5" />, action: jump("#activity") },
      { id: "stack", label: "Stack, Awards & Education", meta: "Section", icon: <ArrowUpRight className="w-3.5 h-3.5" />, action: jump("#stack") },
      { id: "contact", label: "Contact", meta: "Section", icon: <ArrowUpRight className="w-3.5 h-3.5" />, action: jump("#contact") },
      { id: "scene", label: "Hero: Sakura Scene", meta: "View", icon: <ArrowUpRight className="w-3.5 h-3.5" />, action: () => { onSetArtView("scene"); jump("#top")(); } },
      { id: "portrait", label: "Hero: Rising-Sun Portrait", meta: "View", icon: <ArrowUpRight className="w-3.5 h-3.5" />, action: () => { onSetArtView("portrait"); jump("#top")(); } },
      { id: "email", label: `Copy ${PROFILE.email}`, meta: "Copy", icon: <Copy className="w-3.5 h-3.5" />, action: () => { navigator.clipboard?.writeText(PROFILE.email); onClose(); } },
      ...PROJECTS.map((p) => ({
        id: p.id,
        label: p.title,
        meta: p.category,
        icon: <ArrowUpRight className="w-3.5 h-3.5" />,
        action: () => {
          window.open(p.live || p.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      })),
    ];

    const q = query.trim().toLowerCase();
    return q ? all.filter((i) => i.label.toLowerCase().includes(q) || i.meta.toLowerCase().includes(q)) : all;
  }, [onClose, onSetArtView, query, router]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-xs flex items-start justify-center pt-[14vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-surface border border-border-strong overflow-hidden"
          >
            <div className="flex items-center px-4 border-b border-border">
              <Search className="w-4 h-4 text-ink-muted mr-3" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to..."
                aria-label="Search commands"
                className="w-full py-3.5 bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
              />
              <button type="button" onClick={onClose} aria-label="Close" className="text-ink-muted hover:text-ink cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="max-h-72 overflow-y-auto divide-y divide-border">
              {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.action}
                  className="w-full px-4 py-2.5 flex items-center justify-between text-left hover:bg-surface-muted transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2.5 text-sm text-ink">
                    <span className="text-ink-muted">{item.icon}</span>
                    {item.label}
                  </span>
                  <span className="text-[10px] font-mono uppercase text-ink-muted">{item.meta}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
