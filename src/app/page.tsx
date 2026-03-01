"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Skull } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDungeonStore } from "@/store/dungeon-store";
import { DepthGauge } from "@/components/depth-gauge";
import { Commentary } from "@/components/commentary";
import { DungeonGame } from "@/components/DungeonGame";
import { Leaderboard } from "@/components/Leaderboard";
import { useScrollDepth } from "@/hooks/use-scroll-depth";
import { cn } from "@/lib/utils";

function TryAgainButton() {
  const onGameRetry = useDungeonStore((s) => s.onGameRetry);
  if (!onGameRetry) return null;
  return (
    <Button size="lg" onClick={onGameRetry}>
      Try again
    </Button>
  );
}

export default function Home() {
  const {
    dungeonActive,
    depth,
    sessionStartTime,
    totalScrollDistance,
    gameLost,
    enterDungeon,
    leaveDungeon,
  } = useDungeonStore();

  useScrollDepth();

  const sessionMinutes = sessionStartTime
    ? Math.floor((Date.now() - sessionStartTime) / 60000)
    : 0;

  const depthPct = Math.min(100, (depth / 1500) * 100);
  const vignetteOpacity = dungeonActive ? 0.15 + (depthPct / 100) * 0.5 : 0.05;
  const abyssGlow = dungeonActive ? (depthPct / 100) * 0.2 : 0;

  return (
    <main className="min-h-screen bg-noir-bg relative overflow-x-hidden grain">
      {/* Full-screen glitch when game lost + Try again button */}
      <AnimatePresence>
        {gameLost && (
          <motion.div
            key="glitch"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6"
            style={{
              background: "rgba(0,0,0,0.75)",
              backdropFilter: "blur(10px)",
              filter: "contrast(1.2) saturate(0.7)",
            }}
          >
            <p className="text-noir-danger font-mono text-lg text-center px-4">
              You got hit. The abyss wins.
            </p>
            <TryAgainButton />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Noise overlay */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Ambient gradient - stronger when dungeon active */}
      <div
        className={cn(
          "fixed inset-0 pointer-events-none transition-opacity duration-700",
          dungeonActive ? "opacity-100" : "opacity-40"
        )}
        style={{
          background:
            "radial-gradient(ellipse 100% 80% at 50% 0%, rgba(167, 139, 250, 0.12) 0%, transparent 45%)",
        }}
      />

      {/* Depth-reactive vignette */}
      <div
        className="fixed inset-0 pointer-events-none transition-opacity duration-500"
        style={{
          opacity: vignetteOpacity,
          background: `radial-gradient(ellipse 80% 80% at 50% 50%, transparent 30%, rgba(0,0,0,0.6) 100%)`,
          boxShadow: "inset 0 0 120px rgba(0,0,0,0.4)",
        }}
      />

      {/* Abyss glow at bottom when deep */}
      <div
        className="fixed inset-0 pointer-events-none transition-opacity duration-700"
        style={{
          opacity: abyssGlow,
          background:
            "radial-gradient(ellipse 120% 60% at 50% 120%, rgba(248,113,113,0.15) 0%, transparent 50%)",
        }}
      />

      <div className="relative max-w-2xl mx-auto px-4 py-10 sm:py-16 z-10">
        {/* Hero */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-noir-border bg-noir-surface/80 px-4 py-1.5 text-xs text-noir-muted font-mono mb-6">
            <Skull className="h-3.5 w-5" />
            Rogue-like survival
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-3">
            The Scroll
          </h1>
          <p className="text-xl text-noir-muted font-mono">Deep Dungeon</p>
          <p className="text-zinc-500 text-sm mt-4 max-w-md mx-auto">
            The further you scroll, the deeper you go. Survive the falling
            fragments for 30 seconds to earn a Focus Token and clear the abyss.
          </p>
        </motion.header>

        {/* Enter / Leave Dungeon */}
        <motion.div
          className="flex flex-col items-center gap-4 mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <AnimatePresence mode="wait">
            {!dungeonActive ? (
              <motion.div
                key="enter"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                className="flex flex-col items-center gap-3"
              >
                <Button
                  size="lg"
                  onClick={enterDungeon}
                  className="text-base px-8"
                >
                  Enter the Dungeon
                </Button>
              </motion.div>
            ) : (
              <motion.div
                key="leave"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                className="flex flex-col items-center gap-3"
              >
                <Button variant="outline" size="md" onClick={leaveDungeon}>
                  Leave dungeon
                </Button>
                <p className="text-noir-muted text-xs font-mono">
                  Session: {sessionMinutes}m · Scroll:{" "}
                  {Math.round(totalScrollDistance)}px
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <AnimatePresence>
          {dungeonActive && (
            <motion.section
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-8"
            >
              <DepthGauge />
              <Commentary />

              <div>
                <h2 className="text-sm font-medium text-noir-muted uppercase tracking-wider mb-4">
                  Survive the Abyss
                </h2>
                <p className="text-noir-muted text-sm mb-4">
                  Dodge the falling social fragments. Last 30 seconds to earn a
                  Focus Token.
                </p>
                <DungeonGame />
              </div>

              <Leaderboard />
            </motion.section>
          )}
        </AnimatePresence>

        {!dungeonActive && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center text-noir-muted text-sm mt-12"
          >
            Activate the dungeon when you feel the scroll pulling you in.
          </motion.p>
        )}
      </div>
    </main>
  );
}
