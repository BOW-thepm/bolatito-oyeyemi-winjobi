import bubblr from "~/assets/images/bubblr/TV - 1(1).webp";
import cosmicDefender from "~/assets/images/carousel/cosmic-defender.webp";
import feetz from "~/assets/images/carousel/feetz.webp";
import jeangenie from "~/assets/images/carousel/jeangenie.webp";
import msc from "~/assets/images/carousel/msc.webp";
import propertyBoss from "~/assets/images/carousel/property-boss.webp";
import paydayhub from "~/assets/images/paydayhub/paydayhub-thumbnail.webp";
import refucare from "~/assets/images/carousel/refucare.webp";
import todoPlusPlus from "~/assets/images/carousel/todo-plus-plus.webp";

/**
 * Card images for the homepage FlexCarousel, which draws images with WebGL.
 * Bubblr uses the owner's approved artwork, "TV - 1(1).webp", exactly as supplied (the card
 * takes the image's own 5:4 proportions). PaydayHub uses the owner's thumbnail,
 * paydayhub/paydayhub-thumbnail.webp, also as supplied (its own 1671:941 proportions). MSC is a 4:3 crop of its genuine design export
 * (msc-h5.webp). Every other project has a text-led cover (owner-approved): its name and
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
