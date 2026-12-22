import bubblr from "~/assets/images/bubblr/TV - 1(1).webp";
import cosmicDefender from "~/assets/images/carousel/cosmic-defender.webp";
import feetz from "~/assets/images/carousel/feetz.webp";
import jeangenie from "~/assets/images/carousel/jeangenie.webp";
import msc from "~/assets/images/carousel/msc.webp";
import paydayhub from "~/assets/images/paydayhub/paydayhub-thumbnail.webp";
import propertyBoss from "~/assets/images/property-boss/property-boss-devices-in-cinematic-rocks.webp";
import refucare from "~/assets/images/refucare/mobile-web.webp";
import todoPlusPlus from "~/assets/images/carousel/todo-plus-plus.webp";

/**
 * Card images for the homepage FlexCarousel, which draws images with WebGL.
 * Bubblr uses the owner's approved artwork, "TV - 1(1).webp", exactly as supplied (the card
 * takes the image's own 5:4 proportions). PaydayHub uses the owner's thumbnail,
 * paydayhub/paydayhub-thumbnail.webp, also as supplied (its own 1671:941 proportions), and so
 * does Property Boss (owner's "Property Boss Devices in Cinematic Rocks", 1671:941, still a
 * coming-soon project). MSC is a 4:3 crop of its genuine design export
 * (msc-h5.webp). RefuCare uses the mobile mockup from its case study (refucare/mobile-web.webp,
 * 3:2) until the owner supplies a replacement. Every other project has a text-led cover (owner-approved): its name and
 * confirmed details on a tinted ground, rendered by scripts/render-carousel-covers.mjs.
 */
export const carouselImages: Record<string, string> = {
  bubblr,
  paydayhub,
  "cosmic-defender": cosmicDefender,
  msc,
  "todo-plus-plus": todoPlusPlus,
  jeangenie,
  feetz,
  refucare,
  "property-boss": propertyBoss,
};
