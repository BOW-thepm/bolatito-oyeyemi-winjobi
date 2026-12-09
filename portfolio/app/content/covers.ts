import mscH5 from "~/assets/images/msc-h5.webp";

/**
 * Project covers. Kept apart from projects.ts because react-router.config imports that
 * file at build time and cannot load images.
 *
 * Only MSC has a genuine design export. Every other project uses a lettering-only cover:
 * the name set large on a tinted ground. It shows no interface, so nothing is fabricated.
 */
export type Cover =
  { kind: "image"; src: string; alt: string; position?: string } | { kind: "type"; tone: string };

export const covers: Record<string, Cover> = {
  bubblr: { kind: "type", tone: "#e87fb8" },
  paydayhub: { kind: "type", tone: "#5b8def" },
  "cosmic-defender": { kind: "type", tone: "#38d6e8" },
  msc: {
    kind: "image",
    src: mscH5,
    alt: "MSC H5 presentation: two phones showing the mobile storefront and a product detail screen",
    position: "68% 50%",
  },
  "todo-plus-plus": { kind: "type", tone: "#e8b04a" },
  jeangenie: { kind: "type", tone: "#7c83f0" },
  feetz: { kind: "type", tone: "#ef7a4f" },
  refucare: { kind: "type", tone: "#4fc28a" },
};

export function getCover(slug: string): Cover {
  return covers[slug] ?? { kind: "type", tone: "#a06ce0" };
}
