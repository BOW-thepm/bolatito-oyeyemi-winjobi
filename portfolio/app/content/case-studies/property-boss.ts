import devices from "~/assets/images/property-boss/property-boss-devices-in-cinematic-rocks.webp";
import homeCalculator from "~/assets/images/property-boss/live-site/home-calculator.webp";
import homeComparison from "~/assets/images/property-boss/live-site/home-comparison.webp";
import homeFlywheel from "~/assets/images/property-boss/live-site/home-flywheel.webp";
import homeHero from "~/assets/images/property-boss/live-site/home-hero.webp";
import homeTrust from "~/assets/images/property-boss/live-site/home-trust.webp";
import investHero from "~/assets/images/property-boss/live-site/invest-hero.webp";
import investJourney from "~/assets/images/property-boss/live-site/invest-journey.webp";
import investLockups from "~/assets/images/property-boss/live-site/invest-lockups.webp";
import investWhere from "~/assets/images/property-boss/live-site/invest-where.webp";
import mobileCalculator from "~/assets/images/property-boss/live-site/mobile-calculator.webp";
import mobileCare from "~/assets/images/property-boss/live-site/mobile-care.webp";
import mobileComparison from "~/assets/images/property-boss/live-site/mobile-comparison.webp";
import mobileHero from "~/assets/images/property-boss/live-site/mobile-hero.webp";
import mobileTrust from "~/assets/images/property-boss/live-site/mobile-trust.webp";
import mobileVault from "~/assets/images/property-boss/live-site/mobile-vault.webp";
import type { CaseImage, CaseStudy, Shot } from "./types";

/**
 * Property Boss (DRAFT, awaiting the owner's approval, December 2026).
 *
 * Sources: the live product (https://propboss-web.vercel.app), its pages read in full; the
 * owner's thumbnail (property-boss-devices-in-cinematic-rocks.webp, used as supplied); and
 * Nnamdi Chidozie Nna's testimonial (content/testimonials.ts). Every fact about the product
 * below is stated on the live site. Nothing here claims research, metrics or outcomes, and the
 * owner's role is given only as "Product design", as the testimonial states it.
 *
 * Images: screens captured from the live site (scripts/property_boss_live_captures.py), only
 * cropped and resized. Open questions: docs/property-boss-asset-checklist.md.
 */

const wide = (src: string, alt: string, height: number): CaseImage => ({
  src,
  alt,
  width: 1800,
  height,
});

const phone = (src: string, alt: string): Shot => ({
  src,
  alt,
  width: 585,
  height: 1266,
  kind: "photo",
});

export const propertyBoss: CaseStudy = {
  slug: "property-boss",
  // Property Boss's green, lifted to read on the dark page.
  tone: "#5fb98a",
  hero: {
    variant: "story",
    eyebrow: ["2026", "Real Estate"],
    summary:
      "Property Boss is a real estate platform for Nigeria where investors, developers, landowners, agents and manufacturers do property deals together. It asks people to trust it with their money, so the interface keeps verification, fees and progress in plain view at every step.",
    action: { label: "Visit live site", href: "https://propboss-web.vercel.app/" },
    album: [
      {
        shots: [
          {
            src: devices,
            alt: "Property Boss on a desktop monitor and a phone: the home page, “Ecosystem for African real estate”.",
            width: 1671,
            height: 941,
            kind: "photo",
          },
        ],
      },
      {
        shots: [
          {
            src: investHero,
            alt: "The Invest page: “Real estate, from ₦1,000”, with a vault summary card.",
            width: 1800,
            height: 1025,
            kind: "photo",
          },
        ],
      },
    ],
  },
  draft:
    "Draft for review, not yet part of the portfolio. Role, contribution, timeline and content are awaiting Bolatito's confirmation.",
  facts: [
    { label: "Year", value: "2026" },
    { label: "Industry", value: "Real Estate" },
    { label: "Platform", value: "Responsive web" },
    { label: "Role", value: "Product design" },
  ],
  sections: [
    {
      id: "product",
      label: "The product",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "Property Boss describes itself as an ecosystem for African real estate: one verified platform where investors, developers, landowners, agents and manufacturers do real estate deals together.",
            "Investors buy units in fractional vaults, from ₦1,000 a unit. Their money waits in escrow and is released to the build only as each construction milestone is verified, and earnings are paid to their wallet.",
          ],
        },
        {
          type: "tags",
          items: ["Investors", "Developers", "Landowners", "Agents", "Manufacturers"],
        },
        {
          type: "media",
          media: wide(
            homeHero,
            "The Property Boss home page: “Ecosystem for African real estate”, with a fractional vault card and trust signals.",
            1038,
          ),
          caption: "The home page, live.",
        },
      ],
    },
    {
      id: "challenge",
      label: "The challenge",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "In the product's own words, buying property in Nigeria has always meant big sums, trust in strangers and very little visibility. A platform that asks people to invest online has to answer those three doubts before anything else.",
          ],
        },
        {
          type: "cards",
          columns: 3,
          numbered: true,
          items: [
            {
              title: "Big sums",
              body: "Owning property has meant millions for a plot or a flat. Property Boss splits each vault into ₦1,000 units.",
            },
            {
              title: "Trust in strangers",
              body: "Buyers were left to check titles on their own. Here, an adviser reviews every listing before it can go live.",
            },
            {
              title: "Little visibility",
              body: "Money sat in a developer's account, with phone calls and promises for updates. Here it sits in escrow, and every naira appears on the investor's statement.",
            },
          ],
        },
        {
          type: "media",
          media: wide(
            homeComparison,
            "“Property investing, without the guesswork”: the old way compared with Property Boss, row by row.",
            775,
          ),
          caption: "The old way and Property Boss, side by side on the home page.",
        },
      ],
    },
    {
      id: "trust",
      label: "Designing for trust",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "Trust is the product's foundation, so it is never left to a single page. Verification shows up where decisions are made: beside the first call to action, on every vault and in a dedicated checklist.",
          ],
        },
        {
          type: "media",
          media: wide(
            homeTrust,
            "“Investors sleep easy. Every title is checked.”: the document checklist for every vault, with the Certificate of Occupancy, the Governor's Consent and the survey plan.",
            650,
          ),
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              title: "A visible checklist",
              body: "Each vault lists the documents an adviser has checked (the Certificate of Occupancy, the Governor's Consent and the survey plan), each with its source and a clear verified state.",
            },
            {
              title: "Signals at the point of decision",
              body: "The opening call to action sits beside short assurances: escrow-protected, C of O verified and bank-grade security.",
            },
            {
              title: "Following the money",
              body: "The Invest page follows ₦1,000 from the investor into the building: units in the vault's own company, escrow at a custodian bank, and payments made straight to suppliers and builders once each stage is checked.",
            },
          ],
        },
        {
          type: "media",
          media: wide(
            investWhere,
            "“Not to a developer. Into the building.”: where an investor's ₦1,000 goes, with a photograph of a building site.",
            662,
          ),
        },
      ],
    },
    {
      id: "numbers",
      label: "Making the numbers clear",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "Fees and returns are where trust is most easily lost. The calculator lets people slide, type or tap an amount and see at once the units it buys, the 5% facilitation fee and the total they will pay, with an example yearly and monthly payout labelled as an illustration rather than a promise.",
          ],
        },
        {
          type: "media",
          media: wide(
            homeCalculator,
            "“See what your money can do.”: the investment calculator, showing 19 units for ₦20,000, the 5% fee and an example payout at 15% a year.",
            1038,
          ),
        },
        {
          type: "prose",
          paragraphs: [
            "Lock-up options follow the same rule: three plainly named choices, each stating what you give up and what you gain.",
          ],
        },
        {
          type: "media",
          media: wide(
            investLockups,
            "“Stay longer, earn a bigger slice.”: three lock-up options, Flexible, 12-month lock and 24-month lock.",
            650,
          ),
        },
      ],
    },
    {
      id: "platform",
      label: "One platform, five audiences",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "Property Boss connects land, capital, construction and returns rather than stopping at listings. The home page explains that lifecycle in four steps, each with its fee shown upfront, while each audience has its own way in through the Platform menu.",
          ],
        },
        {
          type: "media",
          media: wide(
            homeFlywheel,
            "“One platform for the entire property lifecycle”: origination, funding, development and exit, each with its fee.",
            750,
          ),
        },
        {
          type: "prose",
          paragraphs: [
            "For investors, the Invest page sets out the life of an investment, from creating an account to the final payout, including what happens if a project goes wrong.",
          ],
        },
        {
          type: "media",
          media: wide(
            investJourney,
            "“From first unit to final payout”: the seven stages of an investment, from day one to exit.",
            1125,
          ),
        },
      ],
    },
    {
      id: "responsive",
      label: "On mobile",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "On a phone, the same content reflows into a single column: the comparison becomes a compact table, the calculator's amounts and yields become large tap targets, and customer care stays one tap away.",
          ],
        },
        {
          type: "album",
          label: "Mobile",
          slides: [
            {
              shots: [
                phone(mobileHero, "The home page on a phone."),
                phone(mobileVault, "How a vault works, step one: “Every title is checked”."),
                phone(mobileCalculator, "The investment calculator on a phone."),
              ],
            },
            {
              shots: [
                phone(mobileTrust, "The document checklist on a phone."),
                phone(mobileComparison, "The old way and Property Boss compared, on a phone."),
                phone(mobileCare, "“Real help, any hour.”: customer care on a phone."),
              ],
            },
          ],
        },
      ],
    },
    {
      id: "testimonial",
      label: "Client testimonial",
      blocks: [{ type: "testimonials", project: "property-boss" }],
    },
  ],
};
