"use client";

import { motion } from "framer-motion";
import { useDungeonStore } from "@/store/dungeon-store";
import { Flame, Mountain, Skull } from "lucide-react";
import { cn } from "@/lib/utils";

const MAX_DEPTH = 1500; // expanded scroll range
const FLOORS = 20;

export function DepthGauge() {
  const { depth } = useDungeonStore();
  const level = Math.min(
    FLOORS,
    Math.max(1, Math.floor((depth / MAX_DEPTH) * FLOORS) + 1)
  );
  const pct = Math.min(100, (depth / MAX_DEPTH) * 100);

  return (
    <motion.div
      layout
      className="relative w-full max-w-lg mx-auto"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Dungeon frame */}
      <div className="rounded-2xl border border-noir-border bg-noir-surface/90 p-5 shadow-2xl shadow-black/30 backdrop-blur-sm">
        {/* Header with depth readout */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Flame className="h-5 w-5 text-amber-500" />
            </motion.div>
            <span className="font-mono text-noir-muted text-xs uppercase tracking-widest">
              Depth
            </span>
          </div>
          <div className="font-mono text-right">
            <span className="text-2xl font-bold text-white tabular-nums">
              {depth}
            </span>
            <span className="text-noir-muted text-sm ml-1">m</span>
          </div>
        </div>

        {/* Stair / progress bar */}
        <div className="relative h-4 rounded-full bg-noir-bg border border-noir-border overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full origin-left"
            style={{
              background:
                "linear-gradient(90deg, rgba(167,139,250,0.9) 0%, rgba(245,158,11,0.9) 50%, rgba(248,113,113,0.95) 100%)",
              boxShadow: "0 0 20px rgba(167,139,250,0.3)",
            }}
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ type: "spring", stiffness: 50, damping: 18 }}
          />
          {/* Step marks every 5% */}
          {Array.from({ length: 19 }).map((_, i) => (
            <div
              key={i}
              className="absolute top-0 bottom-0 w-px bg-white/10"
              style={{ left: `${(i + 1) * 5}%` }}
            />
          ))}
        </div>

        {/* Floor labels */}
        <div className="flex justify-between mt-3 text-xs font-mono">
          <span className="flex items-center gap-1 text-emerald-600/90">
            <Mountain className="h-3.5 w-3.5" />
            Surface
          </span>
          <span className="text-noir-muted">
            Level {level} / {FLOORS}
          </span>
          <span className="flex items-center gap-1 text-noir-danger/90">
            <Skull className="h-3.5 w-3.5" />
            Abyss
          </span>
        </div>

        {/* Depth tier label */}
        <div className="mt-2 text-center">
          <span
            className={cn(
              "text-[10px] font-mono uppercase tracking-wider",
              pct < 10 && "text-emerald-500/80",
              pct >= 10 && pct < 27 && "text-noir-accent/80",
              pct >= 27 && pct < 53 && "text-amber-500/80",
              pct >= 53 && pct < 80 && "text-amber-600",
              pct >= 80 && "text-noir-danger"
            )}
          >
            {pct < 10 && "Entrance"}
            {pct >= 10 && pct < 27 && "Shallow"}
            {pct >= 27 && pct < 53 && "Descent"}
            {pct >= 53 && pct < 80 && "Deep"}
            {pct >= 80 && "Abyss"}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
