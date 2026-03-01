/**
 * Depth-tiered narrator dialogue. Each tier has lines that fit how deep the user has scrolled.
 */

export type DepthTier = "surface" | "shallow" | "mid" | "deep" | "abyss";

const DIALOGUE: Record<DepthTier, string[]> = {
  surface: [
    "The stairs are right there. You don't have to go down.",
    "Still on the surface. The feed is patient.",
    "One more scroll. You know how this ends.",
    "The algorithm is pleased. It's just getting started.",
    "Fresh air is literally behind you.",
    "You could close the tab. You won't.",
    "Level one. The descent hasn't begun. Yet.",
    "Your attention span waves from the shore.",
  ],
  shallow: [
    "The light is fading. You're still scrolling.",
    "Deeper now. The void is taking notes.",
    "Three more posts. Then you'll stop. Sure.",
    "Your thumbs have made their choice.",
    "The grass is still outside. You're not.",
    "Depth increases. So does the dread.",
    "The feed has you. It's not letting go.",
    "You're past the point of no return. Keep going.",
    "Touch grass. Your character is counting on it.",
    "The void stares back. You're scrolling anyway.",
  ],
  mid: [
    "The abyss is starting to recognize you.",
    "You've been here before. You'll be here again.",
    "The algorithm has a seat saved for you.",
    "Dopamine mines, deep. You're a regular.",
    "Your screen time weeps. You scroll on.",
    "The surface is a distant memory now.",
    "Halfway to nowhere. Congratulations.",
    "The feed owns this depth. You're just visiting.",
    "Escape is a quest away. You're not moving.",
    "The scroll is infinite. So is the regret.",
  ],
  deep: [
    "The abyss has a name. It's your username.",
    "You've passed the point of salvation.",
    "The algorithm considers you family now.",
    "Grass is a myth. The feed is real.",
    "Your eyes are burning. The scroll continues.",
    "Depth has consumed you. One more post.",
    "The dungeon has a VIP section. You're in it.",
    "Escape requires a quest. You're not even trying.",
    "The void has a newsletter. You're subscribed.",
    "You've scrolled past the event horizon.",
  ],
  abyss: [
    "Welcome to the bottom. The feed never ends.",
    "You've achieved maximum depth. And nothing else.",
    "The abyss says hello. It knew you'd come.",
    "There is no level below this. Only more feed.",
    "You've become one with the scroll.",
    "The grass has forgotten your name.",
    "Escape is a legend. You're the cautionary tale.",
    "You've reached the core. It's just more content.",
    "The algorithm has won. You're the proof.",
    "Touch grass. It's not a suggestion anymore.",
  ],
};

function getTier(depth: number): DepthTier {
  if (depth < 150) return "surface";
  if (depth < 400) return "shallow";
  if (depth < 800) return "mid";
  if (depth < 1500) return "deep";
  return "abyss";
}

export function getDialogueForDepth(depth: number): string {
  const tier = getTier(depth);
  const lines = DIALOGUE[tier];
  const index = Math.floor(depth / 20) % lines.length;
  return lines[index];
}

export { getTier };
