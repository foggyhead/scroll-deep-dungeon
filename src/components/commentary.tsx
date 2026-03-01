"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useDungeonStore } from "@/store/dungeon-store";
import { getDialogueForDepth, getTier } from "@/lib/dialogue";
import { ScrollText } from "lucide-react";
import { cn } from "@/lib/utils";

const TIER_STYLES: Record<ReturnType<typeof getTier>, string> = {
  surface: "border-noir-border bg-noir-surface/80",
  shallow: "border-noir-accent/30 bg-noir-accent/5",
  mid: "border-amber-600/30 bg-amber-950/20",
  deep: "border-amber-700/50 bg-red-950/20",
  abyss: "border-noir-danger/40 bg-noir-danger/10",
};

export function Commentary() {
  const { depth, dungeonActive } = useDungeonStore();
  const display = getDialogueForDepth(depth);
  const tier = getTier(depth);
  const style = TIER_STYLES[tier];

  if (!dungeonActive) return null;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={`${depth}-${display.slice(0, 12)}`}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.35 }}
        className={cn(
          "flex items-start gap-3 rounded-xl border p-4 shadow-lg",
          style
        )}
      >
        <ScrollText className="h-5 w-5 shrink-0 text-noir-accent mt-0.5 opacity-80" />
        <p className="text-sm text-zinc-300 italic font-mono leading-relaxed">
          &ldquo;{display}&rdquo;
        </p>
      </motion.div>
    </AnimatePresence>
  );
}
