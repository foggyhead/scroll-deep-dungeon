"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { cn } from "@/lib/utils";

interface ScoreEntry {
  id: string;
  survival_seconds: number;
  created_at: string;
}

export function Leaderboard() {
  const [scores, setScores] = useState<ScoreEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/scores")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load");
        return res.json();
      })
      .then(setScores)
      .catch(() => setError("Leaderboard unavailable"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="rounded-xl border border-noir-border bg-noir-surface/80 p-4 text-center text-noir-muted text-sm font-mono">
        Loading leaderboard…
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-noir-border bg-noir-surface/80 p-4 text-center text-noir-muted text-sm">
        {error}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl border border-noir-border bg-noir-surface/90 p-4"
    >
      <h3 className="flex items-center gap-2 text-sm font-medium text-noir-muted uppercase tracking-wider mb-3">
        <Trophy className="h-4 w-4 text-amber-500" />
        High scores
      </h3>
      <ul className="space-y-1.5">
        {scores.length === 0 ? (
          <li className="text-noir-muted text-sm font-mono py-2">
            No scores yet. Be the first.
          </li>
        ) : (
          scores.map((entry, i) => (
            <li
              key={entry.id}
              className={cn(
                "flex items-center justify-between font-mono text-sm py-1",
                i === 0 && "text-amber-400",
                i === 1 && "text-zinc-300",
                i === 2 && "text-amber-700",
                i > 2 && "text-noir-muted"
              )}
            >
              <span className="w-6">#{i + 1}</span>
              <span>{entry.survival_seconds}s</span>
            </li>
          ))
        )}
      </ul>
    </motion.div>
  );
}
