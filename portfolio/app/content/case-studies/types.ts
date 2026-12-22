/**
 * Case-study content model. Each project composes its own sequence of sections from these
 * blocks, so no two case studies are forced into the same structure.
 */
export interface CaseImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

/** A media position whose genuine asset has not been supplied yet. Rendered as a labelled frame. */
export interface PendingMedia {
  pending: string;
  ratio?: "wide" | "tall" | "square";
}

export type Media = CaseImage | PendingMedia;

export interface CardItem {
  title?: string;
  body: string;
  points?: readonly string[];
}

export type Block =
  /** Large reading-width statement that opens a section. */
  | { type: "statement"; text: string }
  /** Body paragraphs at reading width. */
  | { type: "prose"; paragraphs: readonly string[] }
  /** Heading left, body right on wide screens. */
  | { type: "split"; heading: string; paragraphs: readonly string[] }
  | {
      type: "cards";
      columns: 2 | 3 | 4;
      numbered?: boolean;
      tone?: "default" | "accent";
      items: readonly CardItem[];
    }
  | { type: "steps"; chain?: readonly string[]; items: readonly { title: string; body: string }[] }
  | { type: "questions"; items: readonly string[] }
  | { type: "bullets"; items: readonly string[] }
  | { type: "media"; media: Media; caption?: string }
  | {
      type: "mediaSplit";
      media: Media;
      side: "left" | "right";
      items: readonly { title?: string; body: string }[];
    }
  | { type: "action"; label: string; href: string }
  /** A row of short labels in pills. */
  | { type: "tags"; items: readonly string[] }
  /**
   * A process overview: a highlighted panel (label, title, text, numbered steps) beside a grid of
   * phases, each with its own small label.
   */
  | {
      type: "approach";
      label: string;
      title: string;
      body: string;
      steps: readonly string[];
      phases: readonly { label: string; title: string; body: string }[];
    }
  /** Product screens side by side, each on its own dark panel. */
  | { type: "screens"; shots: readonly Shot[] }
  /** An image album inside a section (one or more slides). */
  | { type: "album"; label: string; slides: readonly AlbumSlide[] }
  /** A pull quote, shown as written (with its own quotation marks). */
  | { type: "quote"; text: string }
  /** The project's letters from content/testimonials.ts, on the testimonial wall. */
  | { type: "testimonials"; project: string }
  /**
   * A website shown running inside a browser frame: the page scrolls by itself from the top to
   * the footer, then offers a replay (components/case-study/BrowserTour.tsx).
   */
  | { type: "browserTour"; url: string; label: string; image: CaseImage; caption?: string }
  /** Figures as the owner states them: value and label. */
  | { type: "stats"; items: readonly { value: string; label: string }[] };

export interface CaseSection {
  /** Anchor id, also used by the section navigation. */
  id: string;
  label: string;
  title?: string;
  blocks: readonly Block[];
}

export interface CaseStudy {
  slug: string;
  /** Hero composition: each project chooses the opening that suits its story. */
  hero: {
    variant: "editorial" | "cinematic" | "immersive" | "story";
    summary: string;
    media?: Media;
    action?: { label: string; href: string };
    /** "story" only: the metadata line above the title, e.g. ["2026", "E-Commerce"]. */
    eyebrow?: readonly string[];
    /** "story" only: the opening album under the summary. */
    album?: readonly AlbumSlide[];
    /** "story" only: an opening video, shown whole in place of the album. */
    video?: {
      src: string;
      poster: string;
      width: number;
      height: number;
      label: string;
    };
    /** "story" only: a photo shown dimmed behind the opening album's screens. */
    albumBackdrop?: Shot;
  };
  /** Project accent used for markers and glows inside this case study only. */
  tone: string;
  /** Facts shown in the strip under the hero. Only confirmed or sourced values belong here. */
  facts: readonly { label: string; value: string }[];
  notice?: string;
  /** Shown while copy or images are awaiting the owner's confirmation. */
  draft?: string;
  sections: readonly CaseSection[];
}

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
  /** Shown in place of the section paragraph while the slide is shown (section albums). */
  caption?: string;
}

export const isPending = (m: Media): m is PendingMedia => "pending" in m;
