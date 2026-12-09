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
  | { type: "action"; label: string; href: string };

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
    variant: "editorial" | "cinematic" | "immersive";
    summary: string;
    media?: Media;
    action?: { label: string; href: string };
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

export const isPending = (m: Media): m is PendingMedia => "pending" in m;
