import type { CaseStudy } from "./types";

/**
 * Copy: verbatim from the legacy projects.ts. The repo's outcome line ("performed smoothly
 * across browsers") is left out because it can't be verified. The reference's sections
 * (AI workflow, interaction model, contribution) wait for readable copy. The game is live,
 * so the call to action links to it; gameplay captures wait for the owner's go-ahead.
 */
export const cosmicDefender: CaseStudy = {
  slug: "cosmic-defender",
  tone: "#38d6e8",
  draft:
    "Design preview. Cosmic Defender uses the short description from the current site until the copy from your Cosmic Defender reference is supplied in readable form. Gameplay captures will replace the image frame once you approve capturing them from the live game.",
  hero: {
    variant: "immersive",
    summary:
      "Cosmic Defender is a browser-based arcade shooter that brings retro sci-fi energy to modern web gameplay. The interface leans into bold neon typography, high-contrast HUD elements, and clear navigation so players can jump straight into the action.",
    action: { label: "Play live experience", href: "https://cosmic-defender-v3-0.vercel.app/" },
  },
  facts: [
    { label: "Platform", value: "Browser" },
    { label: "Disciplines", value: "Game Design · UI Design · Interaction Design" },
  ],
  sections: [
    {
      id: "idea",
      label: "The idea",
      blocks: [
        {
          type: "statement",
          text: "A browser-based arcade shooter that pairs neon-soaked visuals with fast, responsive gameplay.",
        },
      ],
    },
    {
      id: "challenge",
      label: "The challenge",
      blocks: [
        {
          type: "statement",
          text: "Browser games often feel cluttered or visually flat. The goal was to make a web game feel as immersive and polished as a native title.",
        },
      ],
    },
    {
      id: "approach",
      label: "The approach",
      blocks: [
        {
          type: "statement",
          text: "A dark, cinematic UI with glowing accents, readable arcade type, and a modular menu system that keeps the focus on gameplay.",
        },
      ],
    },
    {
      id: "experience",
      label: "The final experience",
      blocks: [
        { type: "media", media: { pending: "Gameplay capture from the live game", ratio: "wide" } },
        {
          type: "action",
          label: "Play live experience",
          href: "https://cosmic-defender-v3-0.vercel.app/",
        },
      ],
    },
  ],
};
