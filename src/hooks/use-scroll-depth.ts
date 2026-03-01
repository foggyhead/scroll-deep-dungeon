"use client";

import { useEffect, useRef } from "react";
import { useDungeonStore } from "@/store/dungeon-store";

export function useScrollDepth() {
  const { dungeonActive, addScrollDepth } = useDungeonStore();
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    if (!dungeonActive) return;

    const handleScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          const current = window.scrollY;
          const delta = Math.abs(current - lastScrollY.current);
          if (delta >= 5) {
            addScrollDepth(delta);
          }
          lastScrollY.current = current;
          ticking.current = false;
        });
        ticking.current = true;
      }
    };

    lastScrollY.current = window.scrollY;
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [dungeonActive, addScrollDepth]);
}
