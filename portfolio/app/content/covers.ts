import bubblrArtwork from "~/assets/images/bubblr/TV - 1(1).webp";
import mscH5 from "~/assets/images/msc-h5.webp";
import paydayhubThumbnail from "~/assets/images/paydayhub/paydayhub-thumbnail.webp";
import refucareMobileWeb from "~/assets/images/refucare/mobile-web.webp";
import propertyBossDevices from "~/assets/images/property-boss/property-boss-devices-in-cinematic-rocks.webp";

/**
 * Project covers. Kept apart from projects.ts because react-router.config imports that
 * file at build time and cannot load images.
 *
 * Bubblr, PaydayHub and Property Boss use the owner's approved images and MSC a genuine
 * design export. Every other
 * project uses a lettering-only cover: the name set large on a tinted ground. It shows no
 * interface, so nothing is fabricated.
 */
export type Cover =
  | {
      kind: "image";
      src: string;
      alt: string;
      position?: string;
      /** Show the whole image (no cropping) on this background, for approved artwork. */
      contain?: string;
    }
  | { kind: "type"; tone: string };

export const covers: Record<string, Cover> = {
  bubblr: {
    kind: "image",
    src: bubblrArtwork,
    alt: "Bubblr artwork: a smiling boy holds out a phone showing the Bubblr home screen, under the line “A social media app, made for kids”.",
    contain: "#0b0e22",
  },
  paydayhub: {
    kind: "image",
    src: paydayhubThumbnail,
    alt: "PaydayHub on a phone and a laptop: the loan dashboard and the website home page, “Get Loans Anytime, Anywhere with Low Interest”.",
    // Fallback panels are narrower than the image: keep the laptop's website in view.
    position: "64% 50%",
  },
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
  // Owner direction (December 2026): the image from RefuCare's former case-study opening, until
  // she supplies a replacement. Shown whole on its own dark ground.
  refucare: {
    kind: "image",
    src: refucareMobileWeb,
    alt: "RefuCare in a mobile browser on two phones: the clinic finder and the home screen, “New to Canada?”.",
    contain: "#08090b",
  },
  "property-boss": {
    kind: "image",
    src: propertyBossDevices,
    alt: "Property Boss on a desktop monitor and a phone among dark rocks: the home page, “Ecosystem for African real estate”.",
    // Shown whole (no cropping) on the image's own near-black edge colour.
    contain: "#050709",
  },
};

export function getCover(slug: string): Cover {
  return covers[slug] ?? { kind: "type", tone: "#a06ce0" };
}
