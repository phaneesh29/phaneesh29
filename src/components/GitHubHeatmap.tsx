"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface Day {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

const LEVEL_COLORS: Record<number, string> = {
  0: "bg-[#efece6]",
  1: "bg-[#e8ced3]",
  2: "bg-[#cf8d98]",
  3: "bg-[#a64958]",
  4: "bg-[#7e1f2f]",
};

export function GitHubHeatmap() {
  const [total, setTotal] = useState<number | null>(null);
  const [days, setDays] = useState<Day[]>([]);
  const [hovered, setHovered] = useState<Day | null>(null);

  useEffect(() => {
    fetch("/api/contributions")
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && Array.isArray(d.contributions) && d.contributions.length > 0) {
          setTotal(d.total);
          setDays(d.contributions);
        }
      })
      .catch(() => {});
  }, []);

  // Group chronologically into columns of 7 days (Sunday -> Saturday alignment)
  const weeks = useMemo(() => {
    if (days.length === 0) return [];
    const firstDate = new Date(days[0].date + "T00:00:00");
    const padStart = firstDate.getDay();
    const padded: (Day | null)[] = [
      ...Array.from({ length: padStart }, () => null),
      ...days,
    ];
    const cols: (Day | null)[][] = [];
    for (let i = 0; i < padded.length; i += 7) {
      cols.push(padded.slice(i, i + 7));
    }
    return cols;
  }, [days]);

  const monthLabels = useMemo(() => {
    const labels: { col: number; label: string }[] = [];
    let lastMonth = -1;
    weeks.forEach((week, colIdx) => {
      const firstValid = week.find((d) => d !== null);
      if (!firstValid) return;
      const dt = new Date(firstValid.date + "T00:00:00");
      const m = dt.getMonth();
      if (m !== lastMonth) {
        lastMonth = m;
        labels.push({
          col: colIdx,
          label: dt.toLocaleString("en-US", { month: "short" }),
        });
      }
    });
    return labels;
  }, [weeks]);

  return (
    <section id="activity" className="py-16 sm:py-20 px-5 sm:px-8 border-t border-border">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-accent mb-1.5">
              Consistency
            </p>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-ink">
              GitHub Activity
              {total !== null && (
                <span className="block sm:inline-block mt-1 sm:mt-0 sm:ml-3 text-sm font-mono font-normal text-ink-muted">
                  {total.toLocaleString()} contributions · past year
                </span>
              )}
            </h2>
          </div>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-mono text-ink-secondary hover:text-accent transition-colors"
          >
            @{PROFILE.handle} <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="border border-border bg-surface p-4 sm:p-6">
          {weeks.length > 0 ? (
            <>
              <div className="overflow-x-auto pb-2">
                <div className="min-w-[680px]">
                  {/* Month markers */}
                  <div
                    className="grid gap-[3px] mb-1.5 text-[10px] font-mono text-ink-muted"
                    style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
                  >
                    {weeks.map((_, idx) => {
                      const match = monthLabels.find((m) => m.col === idx);
                      return (
                        <span key={idx} className="overflow-visible whitespace-nowrap">
                          {match ? match.label : ""}
                        </span>
                      );
                    })}
                  </div>

                  {/* Contribution squares */}
                  <div
                    className="grid gap-[3px]"
                    style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
                    onMouseLeave={() => setHovered(null)}
                  >
                    {weeks.map((week, wIdx) => (
                      <div key={wIdx} className="grid grid-rows-7 gap-[3px]">
                        {Array.from({ length: 7 }).map((__, dIdx) => {
                          const day = week[dIdx] ?? null;
                          if (!day) {
                            return <span key={dIdx} className="aspect-square w-full" />;
                          }
                          return (
                            <span
                              key={day.date}
                              onMouseEnter={() => setHovered(day)}
                              title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`}
                              className={`aspect-square w-full rounded-[2px] transition-transform duration-150 hover:scale-125 ${LEVEL_COLORS[day.level] ?? LEVEL_COLORS[0]}`}
                            />
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-border flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-ink-muted">
                <span>
                  {hovered
                    ? `${hovered.count} contribution${hovered.count === 1 ? "" : "s"} on ${hovered.date}`
                    : "Hover any square to inspect daily activity."}
                </span>
                <div className="inline-flex items-center gap-1.5">
                  <span>Less</span>
                  {[0, 1, 2, 3, 4].map((lvl) => (
                    <span
                      key={lvl}
                      className={`w-2.5 h-2.5 rounded-[2px] ${LEVEL_COLORS[lvl]}`}
                    />
                  ))}
                  <span>More</span>
                </div>
              </div>
            </>
          ) : (
            <div className="py-10 text-center text-xs font-mono text-ink-muted">
              Loading contribution graph for @{PROFILE.handle}…
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
