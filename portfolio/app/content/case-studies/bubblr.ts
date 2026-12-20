import brandDesignPhone from "~/assets/images/bubblr-presentation/brand-design-phone.webp";
import homeCreatorsFeed from "~/assets/images/bubblr-presentation/bubblr-album-01-transparent.webp";
import homeMissAlbert from "~/assets/images/bubblr-presentation/bubblr-album-02-miss-albert.webp";
import homeNikoJayProfile from "~/assets/images/bubblr-presentation/bubblr-album-02-niko-jay-profile.webp";
import homeBettySora from "~/assets/images/bubblr-presentation/bubblr-album-03-betty-sora.webp";
import homeNikoJayReel from "~/assets/images/bubblr-presentation/bubblr-album-03-niko-jay-reel.webp";
import children from "~/assets/images/bubblr-presentation/children-on-sofa.webp";
import exploreArtBuds from "~/assets/images/bubblr-presentation/explore-art-buds.webp";
import exploreBubblingSpaces from "~/assets/images/bubblr-presentation/explore-bubbling-spaces.webp";
import exploreCultureQuest from "~/assets/images/bubblr-presentation/explore-culture-quest.webp";
import exploreLiveEvents from "~/assets/images/bubblr-presentation/explore-live-events.webp";
import exploreRocketBuildHour from "~/assets/images/bubblr-presentation/explore-rocket-build-hour.webp";
import exploreStemExplorers from "~/assets/images/bubblr-presentation/explore-stem-explorers.webp";
import heroLifestyle from "~/assets/images/bubblr-presentation/hero-lifestyle.webp";
import liveReactions from "~/assets/images/bubblr-presentation/live-reactions.webp";
import onboardingBubblePattern from "~/assets/images/bubblr-presentation/onboarding-bubble-pattern-login.webp";
import onboardingChooseExplore from "~/assets/images/bubblr-presentation/onboarding-choose-what-to-explore.webp";
import onboardingGrownUpEmail from "~/assets/images/bubblr-presentation/onboarding-grown-up-email.webp";
import onboardingNameEntry from "~/assets/images/bubblr-presentation/onboarding-name-entry.webp";
import onboardingWaiting from "~/assets/images/bubblr-presentation/onboarding-waiting-for-approval.webp";
import parentAndChild from "~/assets/images/bubblr-presentation/parent-and-child.webp";
import parentalControlHand from "~/assets/images/bubblr-presentation/parental-control-hand.webp";
import problemStatement from "~/assets/images/bubblr-presentation/problem-statement.webp";
import profile from "~/assets/images/bubblr-presentation/profile.webp";
import spacesOnTheGo from "~/assets/images/bubblr-presentation/spaces-on-the-go.webp";
import splash1 from "~/assets/images/bubblr-presentation/splash-onboarding-1.webp";
import type { CaseStudy } from "./types";

/**
 * Bubblr case study.
 *
 * Source of truth (owner, December 2026): the original Bubblr case-study page (AppDeploy),
 * supplied as screenshots. Its section order, labels, copy, metadata, colour values and image
 * order are reproduced here word for word; nothing is paraphrased or added. The copy keeps the
 * original's wording exactly, including "I designed the profile Page" under Home page.
 *
 * Images and alt texts follow the original page. Photographs are WebP copies of the owner's
 * files in app/assets/images/bubblr/ at their original pixel size; the album screens and the two
 * transparent mockups are the original page's own exports, recovered into
 * app/assets/images/bubblr/original-page/ (scripts/bubblr_presentation.py; the guardian's email is
 * removed from two onboarding screens). The approved artwork "TV - 1(1).webp" stays the carousel
 * card and fallback cover; it is not part of the original case-study page.
 *
 * Albums keep the original's slides: each slide shows one or more screens and has its own
 * caption, which replaces the section's paragraph while the slide is shown (as in the original).
 */

/** How an image sits on the dark page. */
export type ShotKind =
  /** Photograph or photo mockup with its own background: rounded frame. */
  | "photo"
  /** Device render on a transparent background: sits on a dark panel. */
  | "device";

export interface Shot {
  src: string;
  alt: string;
  width: number;
  height: number;
  kind: ShotKind;
}

/** One album slide: its screens, side by side, and the caption shown with it. */
export interface AlbumSlide {
  shots: readonly Shot[];
  caption: string;
}

const shots = {
  hero: {
    src: heroLifestyle,
    alt: "Child smiling while using bubblr at home",
    width: 1094,
    height: 717,
    kind: "photo",
  },
  brandDesign: {
    src: brandDesignPhone,
    alt: "Phone showing the bubblr app icon on the home screen",
    width: 700,
    height: 602,
    kind: "device",
  },
  problemStatement: {
    src: problemStatement,
    alt: "Parent concerned about a child's phone use",
    width: 1094,
    height: 720,
    kind: "photo",
  },
  splash1: {
    src: splash1,
    alt: "Splash screen and onboarding flow on two phones",
    width: 473,
    height: 620,
    kind: "device",
  },
  nameEntry: {
    src: onboardingNameEntry,
    alt: "Name entry onboarding screen",
    width: 248,
    height: 500,
    kind: "device",
  },
  grownUpEmail: {
    src: onboardingGrownUpEmail,
    alt: "Grown-up email onboarding screen",
    width: 248,
    height: 500,
    kind: "device",
  },
  waiting: {
    src: onboardingWaiting,
    alt: "Waiting for guardian approval screen",
    width: 248,
    height: 500,
    kind: "device",
  },
  chooseExplore: {
    src: onboardingChooseExplore,
    alt: "Choose what your child can explore screen",
    width: 248,
    height: 500,
    kind: "device",
  },
  bubblePattern: {
    src: onboardingBubblePattern,
    alt: "Bubble pattern login screen",
    width: 248,
    height: 500,
    kind: "device",
  },
  homeFeed: {
    src: homeCreatorsFeed,
    alt: "Bubblr Home page creators feed",
    width: 363,
    height: 750,
    kind: "device",
  },
  missAlbert: {
    src: homeMissAlbert,
    alt: "Miss Albert creator profile",
    width: 363,
    height: 750,
    kind: "device",
  },
  nikoJayProfile: {
    src: homeNikoJayProfile,
    alt: "Niko & Jay creator profile",
    width: 363,
    height: 750,
    kind: "device",
  },
  bettySora: {
    src: homeBettySora,
    alt: "Betty Sora creator reel",
    width: 363,
    height: 750,
    kind: "device",
  },
  nikoJayReel: {
    src: homeNikoJayReel,
    alt: "Niko & Jay creator reel",
    width: 363,
    height: 750,
    kind: "device",
  },
  spacesOnTheGo: {
    src: spacesOnTheGo,
    alt: "Checking bubblr on the go",
    width: 1094,
    height: 720,
    kind: "photo",
  },
  bubblingSpaces: {
    src: exploreBubblingSpaces,
    alt: "Explore page showing bubbling spaces and Culture Quest",
    width: 248,
    height: 500,
    kind: "device",
  },
  stemExplorers: {
    src: exploreStemExplorers,
    alt: "STEM Explorers space detail",
    width: 248,
    height: 500,
    kind: "device",
  },
  cultureQuest: {
    src: exploreCultureQuest,
    alt: "Culture Quest space detail",
    width: 248,
    height: 500,
    kind: "device",
  },
  artBuds: {
    src: exploreArtBuds,
    alt: "Art Buds space detail",
    width: 248,
    height: 500,
    kind: "device",
  },
  liveEvents: {
    src: exploreLiveEvents,
    alt: "STEM Explorers live events tab",
    width: 248,
    height: 500,
    kind: "device",
  },
  rocketBuildHour: {
    src: exploreRocketBuildHour,
    alt: "Live Rocket Build Hour event screen",
    width: 248,
    height: 500,
    kind: "device",
  },
  liveReactions: {
    src: liveReactions,
    alt: "Watching a bubblr video call",
    width: 1114,
    height: 740,
    kind: "photo",
  },
  profile: {
    src: profile,
    alt: "Destiny Popoola's bubblr profile page",
    width: 317,
    height: 620,
    kind: "device",
  },
  parentAndChild: {
    src: parentAndChild,
    alt: "Parent and child reviewing bubblr settings together",
    width: 540,
    height: 300,
    kind: "photo",
  },
  parentalControl: {
    src: parentalControlHand,
    alt: "Parental control settings in bubblr",
    width: 469,
    height: 617,
    kind: "device",
  },
  children: {
    src: children,
    alt: "Kids enjoying bubblr together",
    width: 445,
    height: 413,
    kind: "photo",
  },
} satisfies Record<string, Shot>;

/** The original page's content, in its order. Copy is verbatim. */
export const bubblrStory = {
  tone: "#8f8cff",
  /** Shown as "2026 • Social Media" above the title, as in the original. */
  eyebrow: ["2026", "Social Media"],
  intro:
    "bubblr is a social media mobile app designed specifically for kids aged 8–12. Its purpose is to create a safe, educational, and fun digital space where children can connect, learn, and express themselves without exposure to the risks common on adult platforms, such as inappropriate content, cyberbullying, or privacy violations.",
  /** The original "View prototype" destination, recovered from the original page's source. */
  prototypeUrl:
    "https://www.figma.com/proto/m2vzxfc2tcxsYgXIeAt6Vo/Bubblr-1?node-id=363-1847&p=f&t=VWHBnvnfHOFBdga9-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=354%3A1983" as
      string | undefined,
  heroImage: shots.hero,
  facts: [
    { label: "Year", value: "2026" },
    { label: "Platform", value: "Mobile App" },
    { label: "Category", value: "Social Media" },
    { label: "Scope", value: "End-to-End UI/UX Design" },
  ],
  brandDesign: {
    body: "The bubblr logo is built around a clean, bold visual identity that fuses a speech bubble with a video camera shape. This combination symbolizes safe communication and creative expression for kids aged 8–12.",
    shot: shots.brandDesign,
  },
  problem: {
    body: "Children ages 8–12 are increasingly drawn to social media, but existing platforms are designed for adults and expose kids to inappropriate content, cyberbullying, unsafe interactions, and privacy risks. Parents and educators face challenges in finding digital spaces that balance safety, creativity, and engagement for this age group.",
    shot: shots.problemStatement,
  },
  audience: {
    body: "To properly address the growing concern over children's exposure to unsafe online content, it is essential to focus on the target audience — kids aged 8–12. At this stage, they are curious and eager to explore digital spaces but lack the maturity to navigate risks such as inappropriate content, cyberbullying, and privacy threats.",
    cards: [
      {
        title: "Common Goals",
        points: [
          "Safe digital exploration and social connection",
          "Creative self-expression through media and storytelling",
          "Positive peer interaction that builds confidence",
          "Balanced screen time with fun and learning",
        ],
      },
      {
        title: "Pain Points",
        points: [
          "Parents limit screen time, creating tension between curiosity and boundaries",
          "Too much adult content on mainstream platforms, exposing kids to unsafe material",
          "Cyberbullying and peer pressure in online communities",
          "Lack of privacy awareness among kids",
        ],
      },
      {
        title: "Motivations",
        points: [
          "Desire to connect with friends safely",
          "Curiosity to explore digital spaces independently",
          "Recognition and validation of creativity",
          "Parents and educators motivated by reassurance of safety",
        ],
      },
      {
        title: "Behaviors",
        points: [
          "Frequent use of smartphones and tablets for connection, entertainment, and learning",
          "Sharing content and joining videos, engaging with peers",
          "Engaging in group chats or communities",
          "Rarely self-monitoring or limiting their own screen time",
        ],
      },
      {
        title: "Needs",
        points: [
          "Safe communication tools with age-appropriate filters",
          "Creative outlets for self-expression",
          "Guidance and resources from parents and teachers",
          "Positive peer interaction and educational enrichment",
        ],
      },
    ],
  },
  designSystem: {
    heading: "Typography and Color System",
    typeface: "Baloo 2",
    typefaceBody:
      "Baloo 2 is a display typeface from the Baloo font family, designed by Ek Type. It's a rounded, heavy sans-serif font that combines friendliness with readability, making it especially suitable for children-focused products, playful branding, and digital interfaces.",
    weights: [
      { label: "Regular", value: 400 },
      { label: "Medium", value: 500 },
      { label: "Semi Bold", value: 600 },
      { label: "Bold", value: 700 },
    ],
    /** bubblr's own product tokens, as listed in the original (not the portfolio's colours). */
    swatches: [
      {
        name: "Primary Gradient",
        value: "#7B5CFF → #45C6FF",
        fill: "linear-gradient(90deg, #7B5CFF, #45C6FF)",
      },
      { name: "Background", value: "#0E1024", fill: "#0E1024" },
      { name: "Background Deep", value: "#030A1A", fill: "#030A1A" },
      { name: "Surface", value: "#171A30", fill: "#171A30" },
      { name: "Surface Elevated", value: "#1F2340", fill: "#1F2340" },
      { name: "On Surface", value: "#F2F3FB", fill: "#F2F3FB" },
      { name: "On Surface (Secondary)", value: "#9498B8", fill: "#9498B8" },
      { name: "On Surface (Tertiary)", value: "#6C7093", fill: "#6C7093" },
      { name: "Stroke", value: "#2A2E50", fill: "#2A2E50" },
    ],
    swatchNote:
      "Swatches sampled directly from the bubblr logo and UI screens — the blue-to-purple gradient anchors the brand mark, with deep navy and slate gray carrying through backgrounds and secondary surfaces.",
  },
  onboarding: {
    album: [
      {
        shots: [shots.splash1],
        caption:
          "The splash screen sets the first impression, welcoming kids with playful energy while clearly connecting them to the app's purpose.",
      },
      {
        shots: [shots.nameEntry, shots.grownUpEmail, shots.waiting],
        caption:
          "To foster a healthy and social platform, parents are required to create a profile for their children or wards using their email addresses for approval.",
      },
      {
        shots: [shots.chooseExplore],
        caption:
          "Parents can  also select the areas their kids can safely explore within the platform, ensuring that content access is guided and age\u2011appropriate. This process establishes accountability and safeguards access, while giving parents control over their child’s digital journey.",
      },
      {
        shots: [shots.bubblePattern],
        caption:
          "For continuous sign\u2011in, bubblr introduces a unique pattern login system, providing both security and a playful, kid\u2011friendly way to access the platform.",
      },
    ] satisfies readonly AlbumSlide[],
  },
  home: {
    /** The only album that advances on its own in the original (every 4.5 seconds). */
    autoplay: true,
    album: [
      {
        shots: [shots.homeFeed],
        caption:
          "A lively hub where kids safely explore creative, educational content from trusted creators.",
      },
      {
        shots: [shots.missAlbert, shots.nikoJayProfile],
        caption:
          "I designed the profile Page as a safe, engaging space where kids can connect with trusted creators and their educational content.",
      },
      {
        shots: [shots.bettySora, shots.nikoJayReel],
        caption:
          "This content screen gives kids a full-screen, immersive view of creator reels, making learning clearer and more engaging.",
      },
    ] satisfies readonly AlbumSlide[],
    photo: shots.spacesOnTheGo,
  },
  explore: {
    album: [
      {
        shots: [shots.bubblingSpaces],
        caption:
          "A lively hub where kids safely explore creative, educational content from trusted creators. Designed for curiosity and storytelling, it avoids social features like likes, comments, follows, hashtags, and messaging. Instead, it focuses on discovery and engagement—helping kids connect with creators who teach, inspire, and entertain.",
      },
      {
        shots: [shots.stemExplorers, shots.cultureQuest, shots.artBuds],
        caption:
          "In the themed bubblr community,  kids join and explore a feed of interactive posts, and respond with playful buttons instead of comments.",
      },
      {
        shots: [shots.liveEvents, shots.rocketBuildHour],
        caption:
          "Joining an event takes kids straight into live, interactive learning sessions within their chosen space, where they can safely watch, react, and participate in real time.",
      },
    ] satisfies readonly AlbumSlide[],
    photo: shots.liveReactions,
  },
  profile: {
    body: "Every design choice is thoughtfully shaped to support clarity, trust, and a sense of belonging — helping kids feel guided, inspired, and connected as they explore.",
    shot: shots.profile,
    points: [
      {
        title: "Simplicity in Personal Dashboard",
        body: "Users see their username and join date, giving each child a sense of identity and ownership. Quick access to saved posts and events makes it easy to revisit favorite challenges, lessons, or livestreams.",
      },
      {
        title: "Functional General Hub",
        body: "Provides a central hub for profile details, parental control, About, settings, and logout. All essentials are grouped together, keeping navigation organized, intuitive, and family-friendly.",
      },
    ],
    parental: {
      title: "Security Through Parental Control",
      body: "Empowering parents to manage screen time, content access, and security settings — helping kids build healthy digital habits while giving families confidence and flexibility in how bubblr fits into their routines.",
      photo: shots.parentAndChild,
      shot: shots.parentalControl,
    },
  },
  /** The original page's closing link: MSC, shown with the year 2026. */
  nextProjectYear: "2026",
  impact: {
    body: "A seamless social experience for kids aged 8–12, with features that are innovative, safe, and tailored to their needs.",
    cards: [
      {
        icon: "✨",
        title: "Innovative engagement",
        body: "Fresh features spark curiosity and keep kids excited.",
      },
      {
        icon: "🛡",
        title: "Safe environment",
        body: "Protects against risks like bullying or harmful content.",
      },
      {
        icon: "💙",
        title: "Confidence boost",
        body: "Kids feel secure expressing themselves and exploring.",
      },
      {
        icon: "💡",
        title: "Creative learning",
        body: "Encourages imagination while blending fun with education.",
      },
    ],
    shot: shots.children,
  },
} as const;

/**
 * The original page's sections, in order. `label` is the section label on the page; `nav` is
 * the short name the original's progress indicator shows.
 */
export const bubblrSections = [
  { id: "overview", label: "Overview", nav: "Overview" },
  { id: "brand-design", label: "Brand Design", nav: "Brand Design" },
  { id: "problem", label: "Problem Statement", nav: "Problem" },
  { id: "audience", label: "Target Audience", nav: "Audience" },
  { id: "design-system", label: "Design System", nav: "Design System" },
  { id: "onboarding", label: "Splash and Onboarding", nav: "Onboarding" },
  { id: "home", label: "Home page", nav: "Home page" },
  { id: "explore", label: "Explore page", nav: "Explore page" },
  { id: "profile", label: "Profile", nav: "Profile" },
  { id: "impact", label: "bubblr Impact & Solution", nav: "Impact" },
] as const;

export type BubblrSectionId = (typeof bubblrSections)[number]["id"];

/** Shared case-study record (page metadata and content checks). Bubblr renders its own view. */
export const bubblr: CaseStudy = {
  slug: "bubblr",
  tone: bubblrStory.tone,
  hero: { variant: "immersive", summary: bubblrStory.intro },
  facts: bubblrStory.facts,
  sections: bubblrSections.map((s) => ({ id: s.id, label: s.label, blocks: [] })),
};
