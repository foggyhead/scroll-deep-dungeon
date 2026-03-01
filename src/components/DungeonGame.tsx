"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Music, Camera } from "lucide-react";
import { useMiniGame, type FragmentType } from "@/hooks/useMiniGame";
import { useDungeonStore } from "@/store/dungeon-store";
import { Button } from "@/components/ui/button";
import { ShareLink } from "@/components/ShareLink";
import { Coins, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCallback, useState } from "react";

function FragmentIcon({ type }: { type: FragmentType }) {
  if (type === "tiktok")
    return <Music className="h-full w-full text-pink-400" />;
  return <Camera className="h-full w-full text-amber-400" />;
}

export function DungeonGame() {
  const {
    boxRef,
    boxWidth,
    boxHeight,
    playerX,
    playerY,
    playerSize,
    fragments,
    fragmentSize,
    gameStatus,
    timeLeftMs,
    survivalSeconds,
    survivalTargetSeconds,
    startGame,
    movePlayer,
    retry,
  } = useMiniGame();

  const {
    addFocusToken,
    recordSurvival,
    bestSurvivalSeconds,
    focusTokens,
    setGameLost,
    setGameRetry,
  } = useDungeonStore();

  useEffect(() => {
    const doRetry = () => {
      setGameLost(false);
      retry();
    };
    setGameRetry(doRetry);
    return () => setGameRetry(null);
  }, [setGameRetry, setGameLost, retry]);

  const [submittedScore, setSubmittedScore] = useState(false);

  useEffect(() => {
    if (gameStatus === "lost") setGameLost(true);
  }, [gameStatus, setGameLost]);

  useEffect(() => {
    if (gameStatus === "playing") setSubmittedScore(false);
  }, [gameStatus]);

  const handleWin = useCallback(() => {
    addFocusToken();
    recordSurvival(survivalSeconds);
    if (!submittedScore) {
      setSubmittedScore(true);
      fetch("/api/scores", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ survival_seconds: survivalSeconds }),
      }).catch(() => {});
    }
  }, [addFocusToken, recordSurvival, survivalSeconds, submittedScore]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (gameStatus === "playing") movePlayer(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (gameStatus === "playing" && e.touches[0])
      movePlayer(e.touches[0].clientX);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center justify-between w-full max-w-md text-sm font-mono text-noir-muted">
        <span>Survive {survivalTargetSeconds}s</span>
        {gameStatus === "playing" && (
          <span className="text-noir-accent">
            {Math.ceil(timeLeftMs / 1000)}s left
          </span>
        )}
      </div>

      <motion.div
        ref={boxRef}
        className={cn(
          "relative rounded-xl border-2 overflow-hidden select-none touch-none",
          "border-noir-border bg-noir-bg",
          "cursor-none"
        )}
        style={{ width: boxWidth, height: boxHeight }}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        {/* Grid background */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(167,139,250,0.15) 1px, transparent 1px),
              linear-gradient(90deg, rgba(167,139,250,0.15) 1px, transparent 1px)
            `,
            backgroundSize: "24px 24px",
          }}
        />

        <AnimatePresence>
          {gameStatus === "idle" && (
            <motion.div
              key="start"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-noir-surface/90 z-10"
            >
              <p className="text-sm text-noir-muted text-center px-4">
                Dodge the falling fragments. Survive 30 seconds.
              </p>
              <Button size="lg" onClick={startGame}>
                Start
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Player - pixel cursor */}
        <AnimatePresence>
          {(gameStatus === "playing" || gameStatus === "won") && (
            <motion.div
              key="player"
              className="absolute z-20 rounded-full bg-noir-accent shadow-lg shadow-noir-accent/50"
              style={{
                width: playerSize,
                height: playerSize,
                left: playerX,
                top: playerY,
              }}
              initial={{ scale: 0 }}
              animate={{
                scale: 1,
                transition: { type: "spring", stiffness: 400, damping: 20 },
              }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            />
          )}
        </AnimatePresence>

        {/* Falling fragments */}
        {fragments.map((f) => (
          <motion.div
            key={f.id}
            className="absolute z-10 flex items-center justify-center rounded-lg bg-noir-surface border border-noir-border"
            style={{
              width: fragmentSize,
              height: fragmentSize,
              left: f.x,
              top: f.y,
            }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.15 }}
          >
            <FragmentIcon type={f.type} />
          </motion.div>
        ))}

        {/* Won overlay */}
        <AnimatePresence>
          {gameStatus === "won" && (
            <motion.div
              key="won"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-noir-bg/95 z-30"
              onAnimationComplete={handleWin}
            >
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="text-center space-y-4"
              >
                <div className="flex items-center justify-center gap-2 text-noir-grass mb-2">
                  <Coins className="h-8 w-8" />
                  <span className="text-2xl font-bold">Focus Token!</span>
                </div>
                <p className="text-noir-muted text-sm">
                  You survived {survivalTargetSeconds}s. Screen cleared.
                </p>
                <ShareLink survivalSeconds={survivalSeconds} />
              </motion.div>
              <Button variant="grass" onClick={retry}>
                Play again
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Lost overlay - glitched */}
        <AnimatePresence>
          {gameStatus === "lost" && (
            <motion.div
              key="lost"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-4 z-30 bg-black/80 backdrop-blur-md"
              style={{
                filter: "contrast(1.1) saturate(0.8)",
              }}
            >
              <motion.p
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-noir-danger font-mono text-lg"
              >
                You got hit. The abyss wins.
              </motion.p>
              <Button
                size="lg"
                onClick={() => {
                  setGameLost(false);
                  retry();
                }}
              >
                Try again
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <div className="flex items-center gap-4 text-xs font-mono text-noir-muted">
        <span className="flex items-center gap-1">
          <Coins className="h-3.5 w-3.5 text-noir-grass" />
          Focus Tokens: {focusTokens}
        </span>
        {bestSurvivalSeconds > 0 && (
          <span className="flex items-center gap-1">
            <Trophy className="h-3.5 w-3.5 text-amber-500" />
            Best: {bestSurvivalSeconds}s
          </span>
        )}
      </div>
    </div>
  );
}
