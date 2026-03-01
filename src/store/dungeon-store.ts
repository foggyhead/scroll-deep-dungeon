import { create } from "zustand";
import { persist } from "zustand/middleware";

interface DungeonState {
  dungeonActive: boolean;
  depth: number;
  sessionStartTime: number | null;
  totalScrollDistance: number;
  focusTokens: number;
  bestSurvivalSeconds: number;
  gameLost: boolean; // not persisted - screen glitch until retry
  onGameRetry: (() => void) | null;
  // Actions
  enterDungeon: () => void;
  leaveDungeon: () => void;
  addScrollDepth: (delta: number) => void;
  addFocusToken: () => void;
  recordSurvival: (seconds: number) => void;
  setGameLost: (lost: boolean) => void;
  setGameRetry: (fn: (() => void) | null) => void;
}

export const useDungeonStore = create<DungeonState>()(
  persist(
    (set) => ({
      dungeonActive: false,
      depth: 0,
      sessionStartTime: null,
      totalScrollDistance: 0,
      focusTokens: 0,
      bestSurvivalSeconds: 0,
      gameLost: false,
      onGameRetry: null,

      enterDungeon: () =>
        set({
          dungeonActive: true,
          sessionStartTime: Date.now(),
        }),

      leaveDungeon: () =>
        set({
          dungeonActive: false,
          sessionStartTime: null,
        }),

      addScrollDepth: (delta: number) =>
        set((state) => ({
          depth: Math.min(9999, state.depth + Math.round(delta)),
          totalScrollDistance: state.totalScrollDistance + delta,
        })),

      addFocusToken: () =>
        set((state) => ({ focusTokens: state.focusTokens + 1 })),

      recordSurvival: (seconds: number) =>
        set((state) => ({
          bestSurvivalSeconds: Math.max(state.bestSurvivalSeconds, seconds),
        })),

      setGameLost: (lost: boolean) => set({ gameLost: lost }),
      setGameRetry: (fn) => set({ onGameRetry: fn }),
    }),
    {
      name: "scroll-deep-dungeon",
      partialize: (state) => ({
        dungeonActive: state.dungeonActive,
        depth: state.depth,
        sessionStartTime: state.sessionStartTime,
        totalScrollDistance: state.totalScrollDistance,
        focusTokens: state.focusTokens,
        bestSurvivalSeconds: state.bestSurvivalSeconds,
        onGameRetry: undefined,
      }),
    }
  )
);
