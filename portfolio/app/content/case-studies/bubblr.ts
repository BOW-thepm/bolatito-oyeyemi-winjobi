import type { CaseStudy } from "./types";

/**
 * Copy: verbatim from the legacy projects.ts Bubblr chapters 01–07 (the repo marks this copy
 * as a placeholder; the Bubblr reference supersedes it once its text is supplied in readable
 * form). Chapter 08 "Validation" and the metrics strip are left out: they state test results
 * that are not yet confirmed. No Bubblr imagery exists in the repository, so every image
 * position is a labelled pending frame.
 */
export const bubblr: CaseStudy = {
  slug: "bubblr",
  tone: "#e87fb8",
  draft:
    "Design preview. This layout uses Bubblr's existing chapter copy from the current site, which will be replaced by the copy from your Bubblr reference. Image frames show where your design exports will go.",
  hero: {
    variant: "cinematic",
    summary:
      "A safe, playful social media app built for kids — bubbles instead of feeds, with guardrails parents can trust.",
    media: { pending: "Hero image — child using Bubblr at home", ratio: "wide" },
  },
  facts: [
    { label: "Platform", value: "Mobile App" },
    { label: "Disciplines", value: "Kids Safety · UX/UI" },
  ],
  sections: [
    {
      id: "context",
      label: "01 — Context",
      title: "A social app that has to earn a parent's trust first",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "Bubblr set out to give children aged 7 to 12 a place to share photos, drawings and small moments with the people who actually matter to them. Every decision had to satisfy two users at once: the child using the app daily, and the guardian who decides whether it stays installed. That dual mandate shaped the brief — playful enough for a seven-year-old to love, legible enough for a parent to audit in seconds.",
          ],
        },
      ],
    },
    {
      id: "research",
      label: "02 — Research",
      title: "What kids want, what parents fear",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "Conversations with parents and observation sessions with children surfaced a consistent split. Children described sharing as a way to be seen by a handful of people — cousins, best friends, a grandparent. Parents described their anxiety in terms of reach: who can see this, who can contact my child, and what happens when I'm not looking.",
          ],
        },
        {
          type: "cards",
          columns: 2,
          tone: "accent",
          items: [
            { body: "Kids don't want followers; they want a small, familiar audience." },
            { body: "Parents want visibility without becoming a full-time moderator." },
            {
              body: "Public metrics (likes, follower counts) create pressure children aren't equipped for.",
            },
            {
              body: "Reading levels vary widely — copy has to work for a hesitant reader.",
            },
          ],
        },
      ],
    },
    {
      id: "strategy",
      label: "03 — Strategy",
      title: "Bubbles instead of feeds",
      blocks: [
        {
          type: "statement",
          text: "The core product decision was to remove the public feed entirely.",
        },
        {
          type: "prose",
          paragraphs: [
            "A bubble is a small, invite-only circle — a family bubble, a class bubble, a best-friends bubble. Content is posted into a bubble, never to the world, so privacy is structural rather than a setting somebody has to find and switch on. Guardians approve the members of every bubble, which turns safety into a one-time, deliberate action instead of constant surveillance.",
          ],
        },
      ],
    },
    {
      id: "architecture",
      label: "04 — Information architecture",
      title: "Two apps, one system",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "The kid experience is organised around three destinations: Bubbles, Create and Me. Nothing else competes for attention. The guardian experience mirrors the same data through a review lens — pending invites, bubble membership, and a running activity log. Both surfaces are built from one component library, so a change to a card or a button propagates everywhere.",
          ],
        },
        {
          type: "cards",
          columns: 3,
          items: [
            { title: "Kid app", body: "Bubbles → Bubble → Post detail; Create; Me." },
            { title: "Guardian app", body: "Approvals, Bubbles & members, Activity, Settings." },
            {
              title: "Shared primitives",
              body: "Bubble card, member chip, reaction row, approval sheet.",
            },
          ],
        },
        { type: "media", media: { pending: "Sitemap and user flows", ratio: "wide" } },
      ],
    },
    {
      id: "interaction",
      label: "05 — Interaction design",
      title: "Three taps to share, zero dead ends",
      blocks: [
        {
          type: "mediaSplit",
          side: "right",
          media: { pending: "Post creation flow", ratio: "tall" },
          items: [
            {
              body: "Posting was reduced to pick a bubble, add the moment, send. Comments are replaced by a fixed set of reactions plus pre-moderated short replies, which removes the free-text risk without removing the feeling of a response. Friend requests never reach the child directly — they surface in the guardian queue, and the child sees the outcome, not the request.",
            },
          ],
        },
      ],
    },
    {
      id: "identity",
      label: "06 — Visual identity",
      title: "Playful, but never noisy",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "Soft, rounded bubble forms carry the brand across icons, cards and empty states. Colour is high-contrast and used to signal meaning — each bubble gets its own hue so children can navigate by colour before they navigate by name. Touch targets are oversized, type is set large with generous line height, and every label uses plain, short language a seven-year-old can read without help.",
          ],
        },
        {
          type: "bullets",
          items: [
            "Rounded, bubble-derived shape language across all components.",
            "Per-bubble colour coding for pre-literate navigation.",
            "Minimum 48px touch targets and large body type.",
            "Illustration used for guidance and empty states, not decoration.",
          ],
        },
        { type: "media", media: { pending: "Logo, colour palette and type scale", ratio: "wide" } },
      ],
    },
    {
      id: "system",
      label: "07 — Design system",
      title: "A foundation for what ships next",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "Tokens for colour, type, spacing, radius and elevation feed a component library covering navigation, cards, sheets, forms and the approval patterns unique to Bubblr. Documented states — default, pressed, disabled, loading, empty and error — meant engineering could build screens that weren't drawn, and future surfaces inherit the same behaviour for free.",
          ],
        },
      ],
    },
  ],
};
