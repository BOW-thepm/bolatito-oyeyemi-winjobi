import artwork from "~/assets/images/bubblr/TV - 1(1).webp";
import children from "~/assets/images/bubblr-presentation/children-on-sofa.webp";
import explore1 from "~/assets/images/bubblr-presentation/explore-1.webp";
import explore2 from "~/assets/images/bubblr-presentation/explore-2.webp";
import explore3 from "~/assets/images/bubblr-presentation/explore-3.webp";
import heroLifestyle from "~/assets/images/bubblr-presentation/hero-lifestyle.webp";
import home1 from "~/assets/images/bubblr-presentation/home-1.webp";
import home2 from "~/assets/images/bubblr-presentation/home-2.webp";
import home3 from "~/assets/images/bubblr-presentation/home-3.webp";
import liveReactions from "~/assets/images/bubblr-presentation/live-reactions.webp";
import parentAndChild from "~/assets/images/bubblr-presentation/parent-and-child.webp";
import parentalControl from "~/assets/images/bubblr-presentation/parental-control.webp";
import problemStatement from "~/assets/images/bubblr-presentation/problem-statement.webp";
import profile from "~/assets/images/bubblr-presentation/profile.webp";
import spacesOnTheGo from "~/assets/images/bubblr-presentation/spaces-on-the-go.webp";
import splash1 from "~/assets/images/bubblr-presentation/splash-onboarding-1.webp";
import splash2 from "~/assets/images/bubblr-presentation/splash-onboarding-2.webp";
import splash3 from "~/assets/images/bubblr-presentation/splash-onboarding-3.webp";
import theChallenge from "~/assets/images/bubblr-presentation/the-challenge.webp";
import type { CaseStudy } from "./types";

/**
 * Bubblr case study.
 *
 * Opening and project card: the owner's approved artwork "TV - 1(1).webp", used as supplied
 * (not re-encoded or cropped).
 *
 * Source of truth for the product: the owner's final screens (app/assets/images/bubblr/,
 * confirmed by the owner as the final product). Images are WebP copies of those files at their
 * original pixel size (scripts/bubblr_presentation.py); the parental-approval export has the
 * guardian's email address removed.
 *
 * Copy: the original chapters (legacy src/data/projects.ts), kept verbatim where they agree with
 * the final screens and revised only where the earlier private-bubbles concept conflicts with
 * them. Every revised statement describes something visible in the screens. The age range (8 to
 * 12) comes from two final screens: Parental Control ("ages 8–12") and the creator profile
 * ("Approved for ages 8–12"). Test results are kept but marked as awaiting confirmation.
 * Change log: docs/bubblr-asset-checklist.md, "Copy revised for the final product".
 */

/** How an image sits on the dark page. */
export type ShotKind =
  /** Photograph or photo mockup with its own background: rounded frame. */
  | "photo"
  /** Device render on a transparent background: floats on the page with a soft glow. */
  | "device"
  /** Product render on a white background: shown on a light panel, as exported. */
  | "light";

export interface Shot {
  src: string;
  alt: string;
  width: number;
  height: number;
  kind: ShotKind;
}

const shots = {
  artwork: {
    src: artwork,
    alt: "Bubblr: a smiling boy holds a phone out towards the camera, showing the Bubblr home screen with creators and a video post. Text: “A social media app, made for kids. Designed for ages 8–12, where kids can safely connect, learn, explore, and express themselves.” Credit: Bolatito Oyeyemi Winjobi (BOW).",
    width: 1280,
    height: 1024,
    kind: "photo",
  },
  heroLifestyle: {
    src: heroLifestyle,
    alt: "A smiling girl on a sofa in the evening, her face lit by the phone she is holding.",
    width: 1094,
    height: 720,
    kind: "photo",
  },
  theChallenge: {
    src: theChallenge,
    alt: "A phone home screen with the Bubblr app icon.",
    width: 877,
    height: 754,
    kind: "light",
  },
  splash1: {
    src: splash1,
    alt: "Two Bubblr screens: the splash with the bubblr logo, and onboarding reading “Explore cool, engaging videos”.",
    width: 473,
    height: 620,
    kind: "device",
  },
  problemStatement: {
    src: problemStatement,
    alt: "A girl on a sofa looks at her phone while a parent stands behind her, gesturing.",
    width: 1094,
    height: 720,
    kind: "photo",
  },
  parentAndChild: {
    src: parentAndChild,
    alt: "A mother and her son look at a phone together.",
    width: 540,
    height: 300,
    kind: "photo",
  },
  explore1: {
    src: explore1,
    alt: "Bubblr Explore screen: “Bubbling spaces” with STEM Explorers (joined) and Art Buds, above a Culture Quest post asking which country a famous red gate is from.",
    width: 540,
    height: 670,
    kind: "device",
  },
  splash2: {
    src: splash2,
    alt: "Two sign-up screens: “Now let's loop in a grown-up — they'll get an email to say it's okay”, then “We emailed your grown-up! Hang tight”, marked Waiting for approval.",
    width: 614,
    height: 600,
    kind: "device",
  },
  splash3: {
    src: splash3,
    alt: "Sign-up screen “Choose what your child can explore”, with interest chips from Science Experiments to Coloring & Drawing and an All set button.",
    width: 317,
    height: 620,
    kind: "device",
  },
  parentalControl: {
    src: parentalControl,
    alt: "A hand holds a phone showing Parental Control: daily screen-time limit, strict content filter for ages 8–12, approve new spaces, live-event notifications and Bubble Pattern Lock.",
    width: 469,
    height: 617,
    kind: "light",
  },
  home1: {
    src: home1,
    alt: "A hand holds a phone showing Bubblr Home: a row of creators above a video post from Lingo Lexi, with the Home, Explore, Search and Profile tabs.",
    width: 413,
    height: 685,
    kind: "device",
  },
  home3: {
    src: home3,
    alt: "Two full-screen video posts from Bubblr creators.",
    width: 524,
    height: 670,
    kind: "device",
  },
  explore3: {
    src: explore3,
    alt: "STEM Explorers Events tab with a live rocket event, and the live “Rocket Build Hour” screen with 570 watching and a grid of reactions.",
    width: 705,
    height: 650,
    kind: "device",
  },
  home2: {
    src: home2,
    alt: "Two creator profiles: Miss Albert's video grid, and Niko & Jay's details — followers, total videos, on Bubblr since, and content review “Approved for ages 8–12”.",
    width: 837,
    height: 670,
    kind: "device",
  },
  profile: {
    src: profile,
    alt: "A child's Bubblr profile with saved posts and saved events.",
    width: 317,
    height: 620,
    kind: "device",
  },
  children: {
    src: children,
    alt: "Two children on a sofa looking at a phone together.",
    width: 445,
    height: 413,
    kind: "photo",
  },
  explore2: {
    src: explore2,
    alt: "Three space pages — STEM Explorers, Culture Quest and Art Buds — each with a banner, members, description and For you and Events tabs.",
    width: 1006,
    height: 650,
    kind: "device",
  },
  liveReactions: {
    src: liveReactions,
    alt: "A hand holds a phone playing a video, with a grid of reactions beneath it.",
    width: 1114,
    height: 740,
    kind: "photo",
  },
  spacesOnTheGo: {
    src: spacesOnTheGo,
    alt: "A passenger on a plane holds a phone showing a list of Bubblr spaces with Join buttons.",
    width: 1094,
    height: 720,
    kind: "photo",
  },
} satisfies Record<string, Shot>;

export const bubblrStory = {
  tone: "#8f8cff",
  summary:
    "A safe, playful social media app for children aged 8 to 12 — creators, interest-based spaces and live events made for them, with guardrails parents can trust.",
  description:
    "Bubblr is a social media experience designed specifically for children. Kids watch videos from creators whose content is reviewed for their age, join interest-based spaces such as STEM Explorers and Art Buds, and take part in live events. The product balances two audiences at once: children, who want expression, colour and play, and parents, who need visibility, consent and control. The case study covers the full arc — research, information architecture, visual identity, design system, and the final high-fidelity screens.",
  facts: [
    { label: "Platform", value: "Mobile app" },
    { label: "Audience", value: "Children aged 8–12 and their grown-ups" },
    { label: "Disciplines", value: "UX/UI · Kids safety" },
  ],
  /** Owner-approved artwork, used exactly as supplied (also the project's carousel card). */
  hero: shots.artwork,
  lifestyle: shots.heroLifestyle,
  challenge:
    "Mainstream social platforms are built for adults: open feeds, vanity metrics, and strangers one tap away. Kids still want to share their world, and parents still want them to — but not on those terms. The design problem was to keep the joy of sharing while removing the exposure.",
  solution:
    "Bubblr is built around creators whose content is approved for ages 8 to 12 and interest-based spaces that children join. A grown-up is looped in by email while the account waits for their approval, chooses what the child can explore, and holds the Parental Control settings — a daily screen-time limit, a strict content filter and approval before joining new spaces — behind a passcode. Children respond with a fixed set of reactions, and the visual language — rounded forms, one clear accent and plain, friendly copy — was tuned for young readers.",
  challengeShot: shots.theChallenge,
  context: {
    title: "A social app that has to earn a parent's trust first",
    body: "Bubblr set out to give children aged 8 to 12 a social space of their own: videos from creators, interest-based spaces to join and live events to take part in. Every decision had to satisfy two users at once: the child using the app daily, and the guardian who decides whether it stays installed. That dual mandate shaped the brief — playful enough for a child to love, legible enough for a parent to audit in seconds.",
    shot: shots.splash1,
  },
  research: {
    title: "What kids want, what parents fear",
    body: "Conversations with parents and observation sessions with children surfaced a consistent split. Children described sharing as a way to be seen by a handful of people — cousins, best friends, a grandparent. Parents described their anxiety in terms of reach: who can see this, who can contact my child, and what happens when I'm not looking.",
    points: [
      "Kids don't want followers; they want a small, familiar audience.",
      "Parents want visibility without becoming a full-time moderator.",
      "Public metrics (likes, follower counts) create pressure children aren't equipped for.",
      "Reading levels vary widely — copy has to work for a hesitant reader.",
    ],
    shots: [shots.problemStatement, shots.parentAndChild],
  },
  strategy: {
    title: "Creators and spaces, chosen for their age",
    statement:
      "Bubblr is organised around creators approved for ages 8 to 12 and spaces built around children's interests.",
    body: "On Home, children see a row of creators and watch their videos. From Explore they discover spaces — communities such as STEM Explorers, Art Buds and Culture Quest — each with its own page, members, posts under For you and scheduled activities under Events. Every creator profile states its content review: “Approved for ages 8–12”. Joining a new space can be set to need a grown-up's approval, so a child's world grows with their guardian's knowledge.",
    shot: shots.explore1,
  },
  architecture: {
    title: "One app, two audiences",
    body: "The child's experience is organised around four destinations: Home, Explore, Search and Profile. The guardian's role is built into the same app. During sign-up the child loops in a grown-up, who gets an email to say it's okay while the account waits for approval; the grown-up then chooses what the child can explore, from Science Experiments to Calm & Focus Time; and the Parental Control settings sit behind a grown-up's passcode.",
    cards: [
      { title: "Child", body: "Home, Explore, Search and Profile." },
      {
        title: "Grown-up at sign-up",
        body: "Email approval, then at least three interests chosen for the child to explore.",
      },
      {
        title: "Parental Control",
        body: "Behind a grown-up's passcode:",
        points: [
          "Daily screen-time limit",
          "Strict content filter for ages 8–12",
          "Approval before joining new spaces",
          "Notifications about upcoming live events",
          "Bubble Pattern Lock to log back in",
        ],
      },
    ],
    shots: [shots.splash2, shots.splash3, shots.parentalControl],
  },
  interaction: {
    title: "Reactions instead of free text",
    body: "Videos play full screen, with the creator and actions alongside. Comments are replaced by a fixed set of reactions — on posts and during live events such as Rocket Build Hour — which removes the free-text risk without removing the feeling of a response. Creator profiles show who is behind every video: their videos, when they post, followers, how long they have been on Bubblr, and their content review.",
    shots: [shots.home1, shots.home3, shots.explore3],
    profiles: shots.home2,
  },
  identity: {
    title: "Playful, but never noisy",
    body: "Soft, rounded forms carry the brand across cards, chips, avatars and buttons. The interface is dark and calm, and one violet-to-blue gradient is kept for the actions that matter — Join, Continue, All set. Each space has its own icon and illustrated banner, so children can recognise a space before they read its name. Every label uses plain, short, friendly language: “Now let's loop in a grown-up”, “Hang tight — this usually takes a few minutes”.",
    points: [
      "Rounded, bubble-derived shape language across all components.",
      "One accent gradient reserved for primary actions.",
      "An icon and illustrated banner for every space.",
      "Plain, friendly copy written for young readers.",
    ],
    shots: [shots.profile, shots.children],
  },
  system: {
    title: "A foundation for what ships next",
    body: "Tokens for colour, type, spacing, radius and elevation feed a component library covering navigation, cards, sheets, forms and the approval patterns unique to Bubblr. Documented states — default, pressed, disabled, loading, empty and error — meant engineering could build screens that weren't drawn, and future surfaces inherit the same behaviour for free.",
    shot: shots.explore2,
  },
  validation: {
    title: "Tested with both audiences",
    body: "The original case study reported the results below. They have not yet been confirmed against the final product, so they are marked as awaiting confirmation. Verified findings will be shown separately once confirmed.",
    verified: [] as readonly string[],
    awaiting: [
      "Sessions were run with children and, separately, with their guardians.",
      "Children completed a post in under three taps without prompting and understood bubble colour as an identifier immediately.",
      "Guardians could state exactly who could see a given post, which was the single clearest signal that the privacy model was reading correctly.",
      "Remaining friction sat in bubble creation, which was simplified into a named, colour-picked flow.",
      "The design system shipped as a reusable foundation for future Bubblr surfaces.",
    ],
    shot: shots.liveReactions,
  },
  closing: shots.spacesOnTheGo,
} as const;

/** Chapter index: the eight original storytelling sections, in order. */
export const bubblrChapters = [
  { id: "context", label: "Context", title: bubblrStory.context.title },
  { id: "research", label: "Research", title: bubblrStory.research.title },
  { id: "strategy", label: "Strategy", title: bubblrStory.strategy.title },
  { id: "architecture", label: "Information architecture", title: bubblrStory.architecture.title },
  { id: "interaction", label: "Interaction design", title: bubblrStory.interaction.title },
  { id: "identity", label: "Visual identity", title: bubblrStory.identity.title },
  { id: "system", label: "Design system", title: bubblrStory.system.title },
  { id: "validation", label: "Validation", title: bubblrStory.validation.title },
] as const;

/** Shared case-study record (page metadata and content checks). Bubblr renders its own view. */
export const bubblr: CaseStudy = {
  slug: "bubblr",
  tone: bubblrStory.tone,
  hero: { variant: "editorial", summary: bubblrStory.summary },
  facts: bubblrStory.facts,
  sections: bubblrChapters.map((c, i) => ({
    id: c.id,
    label: `${String(i + 1).padStart(2, "0")} — ${c.label}`,
    title: c.title,
    blocks: [],
  })),
};
