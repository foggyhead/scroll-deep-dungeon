"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const SURVIVAL_TARGET_MS = 30_000;
const BOX_WIDTH = 320;
const BOX_HEIGHT = 400;
const PLAYER_SIZE = 24;
const FRAGMENT_SIZE = 36;
const PLAYER_SPEED = 6;
const FRAGMENT_SPEED_BASE = 2;
const FRAGMENT_SPAWN_INTERVAL_MS = 800;

export type FragmentType = "tiktok" | "instagram";

export interface Fragment {
  id: string;
  x: number;
  y: number;
  type: FragmentType;
}

export type GameStatus = "idle" | "playing" | "won" | "lost";

export function useMiniGame() {
  const [playerX, setPlayerX] = useState(BOX_WIDTH / 2 - PLAYER_SIZE / 2);
  const [playerY, setPlayerY] = useState(BOX_HEIGHT - PLAYER_SIZE - 16);
  const [fragments, setFragments] = useState<Fragment[]>([]);
  const [gameStatus, setGameStatus] = useState<GameStatus>("idle");
  const [timeLeftMs, setTimeLeftMs] = useState(SURVIVAL_TARGET_MS);
  const [survivalSeconds, setSurvivalSeconds] = useState(0);

  const boxRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  const spawnRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const fragmentIdRef = useRef(0);
  const playerXRef = useRef(playerX);
  const playerYRef = useRef(playerY);
  const justWonRef = useRef(false);
  playerXRef.current = playerX;
  playerYRef.current = playerY;

  const clamp = (n: number, min: number, max: number) =>
    Math.max(min, Math.min(max, n));

  const startGame = useCallback(() => {
    justWonRef.current = false;
    setGameStatus("playing");
    setTimeLeftMs(SURVIVAL_TARGET_MS);
    setSurvivalSeconds(0);
    setFragments([]);
    setPlayerX(BOX_WIDTH / 2 - PLAYER_SIZE / 2);
    setPlayerY(BOX_HEIGHT - PLAYER_SIZE - 16);
    fragmentIdRef.current = 0;
    lastTimeRef.current = performance.now();
  }, []);

  const spawnFragment = useCallback(() => {
    const type: FragmentType =
      Math.random() > 0.5 ? "tiktok" : "instagram";
    const x = Math.random() * (BOX_WIDTH - FRAGMENT_SIZE);
    fragmentIdRef.current += 1;
    setFragments((prev) => [
      ...prev,
      {
        id: `f-${fragmentIdRef.current}`,
        x,
        y: -FRAGMENT_SIZE,
        type,
      },
    ]);
  }, []);

  useEffect(() => {
    if (gameStatus !== "playing") return;

    spawnRef.current = setInterval(spawnFragment, FRAGMENT_SPAWN_INTERVAL_MS);
    return () => {
      if (spawnRef.current) clearInterval(spawnRef.current);
    };
  }, [gameStatus, spawnFragment]);

  useEffect(() => {
    if (gameStatus !== "playing") return;

    const loop = (now: number) => {
      const dt = Math.min(now - lastTimeRef.current, 50);
      lastTimeRef.current = now;

      setTimeLeftMs((prev) => {
        const next = prev - dt;
        setSurvivalSeconds(Math.ceil((SURVIVAL_TARGET_MS - next) / 1000));
        if (next <= 0) {
          justWonRef.current = true;
          setGameStatus("won");
          return 0;
        }
        return next;
      });

      setFragments((prev) => {
        const speed = FRAGMENT_SPEED_BASE + (SURVIVAL_TARGET_MS - timeLeftMs) / 15000;
        const next = prev
          .map((f) => ({ ...f, y: f.y + speed }))
          .filter((f) => f.y < BOX_HEIGHT + FRAGMENT_SIZE);

        const px = playerXRef.current + PLAYER_SIZE / 2;
        const py = playerYRef.current + PLAYER_SIZE / 2;
        const hit = next.some((f) => {
          const fx = f.x + FRAGMENT_SIZE / 2;
          const fy = f.y + FRAGMENT_SIZE / 2;
          const dist = Math.sqrt((px - fx) ** 2 + (py - fy) ** 2);
          return dist < (PLAYER_SIZE + FRAGMENT_SIZE) / 2;
        });
        if (hit && !justWonRef.current) setGameStatus("lost");
        return next;
      });
    };

    const tick = (now: number) => {
      loop(now);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [gameStatus, timeLeftMs]);

  const movePlayer = useCallback((clientX: number) => {
    if (!boxRef.current) return;
    const rect = boxRef.current.getBoundingClientRect();
    const x = clientX - rect.left - PLAYER_SIZE / 2;
    setPlayerX((prev) => clamp(x, 0, BOX_WIDTH - PLAYER_SIZE));
  }, []);

  const retry = useCallback(() => {
    setGameStatus("idle");
    setFragments([]);
    setTimeout(startGame, 100);
  }, [startGame]);

  return {
    boxRef,
    boxWidth: BOX_WIDTH,
    boxHeight: BOX_HEIGHT,
    playerX,
    playerY,
    playerSize: PLAYER_SIZE,
    fragments,
    fragmentSize: FRAGMENT_SIZE,
    gameStatus,
    timeLeftMs,
    survivalSeconds,
    survivalTargetSeconds: SURVIVAL_TARGET_MS / 1000,
    startGame,
    movePlayer,
    retry,
  };
}
