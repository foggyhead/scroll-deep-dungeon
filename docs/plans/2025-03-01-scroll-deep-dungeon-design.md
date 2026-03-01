# The Scroll-Deep Dungeon — Design Doc

**Date:** 2025-03-01

## Goal

Gamified web app that turns doomscrolling into a rogue-like: scrolling = going deeper into a dungeon; escaping = completing real-world "Touch Grass" quests. Moody noir UI with real-time depth and optional LLM commentary.

## Architecture

- **Frontend:** Next.js App Router, Tailwind, shadcn-style components, Framer Motion, Zustand.
- **Backend:** Next.js API routes (Node) for stats and dungeon logic; optional route for LLM commentary (Gemini API or similar).
- **Tracking:** Scroll depth and session time tracked in-browser (no extension in v1); state persisted in Zustand + localStorage. Extension can be added later.

## Core Flows

1. **Dashboard:** User sees current "depth," character state, active quests, and optional snarky line. "Enter Dungeon" starts tracking.
2. **Dungeon active:** Depth increases with scroll (or time). UI reflects descent (visual/animations). Commentary updates based on depth/stats.
3. **Escape:** User completes a Touch Grass quest (e.g., "Step outside, identify 3 trees"). Completing quest "resurfaces" the character (resets or reduces depth) and unlocks next run.

## Data Model (in-memory + localStorage)

- `depth`: number (0–max depth)
- `dungeonActive`: boolean
- `sessionStartTime`: number (timestamp)
- `totalScrollDistance`: number (cumulative)
- `quests`: list of { id, title, completed, completedAt? }
- `commentary`: string (last LLM line, optional)

## UI Sections

- Hero: title, tagline, "Enter Dungeon" / "Leave Dungeon" CTA.
- Depth gauge: visual "descent" (e.g., level floors or abyss meter).
- Quest card(s): current Touch Grass quests, mark complete.
- Commentary: one line of snark (static fallbacks if no LLM).
- Stats: session time, scroll distance, times escaped (optional).

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS + CVA + clsx + tailwind-merge (shadcn-style)
- **Animations:** Framer Motion
- **State:** Zustand (persist middleware for depth/quests)
- **Icons:** Lucide React
- **LLM:** Optional API route calling Gemini (or local) for commentary

## Out of Scope (v1)

- Browser extension (tracking is same-tab only).
- Auth/user accounts (local state only).
- Mobile app (responsive web only).
