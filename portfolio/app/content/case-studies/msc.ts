import mscAdmin from "~/assets/images/msc-admin.webp";
import mscBuyerCenter from "~/assets/images/msc-buyer-center.webp";
import mscH5 from "~/assets/images/msc-h5.webp";
import mscPc from "~/assets/images/msc-pc.webp";
import heroOverview from "~/assets/images/msc-presentation/msc-hero-1-overview.webp";
import heroBuyerCenter from "~/assets/images/msc-presentation/msc-hero-2-buyer-center.webp";
import heroAdmin from "~/assets/images/msc-presentation/msc-hero-3-admin.webp";
import type { CaseStudy } from "./types";

/**
 * Copy: verbatim from the legacy MscCaseStudy component.
 * Images: the four genuine MSC presentation exports from the repository.
 *
 * Opening (owner revision, December 2026): the original MSC case-study page (AppDeploy, supplied
 * as screenshots) is the source of truth. The hero uses Bubblr's story opening with MSC's own
 * content: the metadata line, title, summary, the original three-image album (images recovered
 * unedited from that page, alt texts as in the original) and its details row, verbatim. The
 * original shows 2026 in the metadata line and "2025 · Ongoing project" as the Year; both are
 * reproduced as they appear (flagged in docs/msc-asset-checklist.md).
 * The rest of the page is unchanged for now: left out there until confirmed are the
 * 100% / 50+ / In Prod figures from the reference.
 */
export const msc: CaseStudy = {
  slug: "msc",
  tone: "#2fc6a5",
  hero: {
    variant: "story",
    eyebrow: ["2026", "E-Commerce"],
    summary:
      "A digital platform that connects licensed pharmacies with verified pharmaceutical suppliers and distributors in Nigeria.",
    album: [
      {
        shots: [
          {
            src: heroOverview,
            alt: "MSC storefront on desktop and mobile",
            width: 1046,
            height: 602,
            kind: "device",
          },
        ],
      },
      {
        shots: [
          {
            src: heroBuyerCenter,
            alt: "MSC Buyer Center dashboard",
            width: 900,
            height: 640,
            kind: "device",
          },
        ],
      },
      {
        shots: [
          {
            src: heroAdmin,
            alt: "MSC Admin dashboard with analytics",
            width: 900,
            height: 640,
            kind: "device",
          },
        ],
      },
    ],
  },
  notice:
    "Confidentiality notice — some product details, workflows, and screens have been generalized or omitted to respect confidentiality agreements.",
  facts: [
    { label: "Year", value: "2025 · Ongoing project" },
    { label: "Platform", value: "Mobile & Desktop" },
    { label: "Team", value: "1 PM, 1 UX, 3 Devs" },
    { label: "Scope", value: "End-to-End UI/UX Design" },
  ],
  sections: [
    {
      id: "challenge",
      label: "The challenge",
      blocks: [
        {
          type: "statement",
          text: "MSC wasn't solving a single problem. It sat at the intersection of pharmaceutical procurement, B2B commerce, and complex operational workflows.",
        },
        {
          type: "cards",
          columns: 3,
          numbered: true,
          items: [
            {
              title: "User Challenge",
              body: "Healthcare providers need a reliable and efficient way to source authentic pharmaceutical products from legitimate suppliers and distributors.",
            },
            {
              title: "Business Challenge",
              body: "Healthcare suppliers and distributors face fragmented operations, making it difficult to efficiently reach licensed pharmacies, manage product visibility, and scale distribution.",
            },
            {
              title: "Technical Challenge",
              body: "Adapting an existing, complex Chinese pharmaceutical platform to Nigerian procurement habits while balancing business, technical, and scalability requirements.",
            },
          ],
        },
      ],
    },
    {
      id: "approach",
      label: "The approach",
      blocks: [
        {
          type: "steps",
          chain: [
            "Understand",
            "Align",
            "Translate",
            "Understand System",
            "Structure",
            "Design",
            "Iterate",
          ],
          items: [
            {
              title: "Understand Users & Business",
              body: "Collaborated with Product Managers and Product Marketers to understand user needs, business context, and market expectations.",
            },
            {
              title: "Align With Business Goals",
              body: "Familiarized myself with the product vision, business objectives, and priorities guiding the redesign.",
            },
            {
              title: "Translate & Define",
              body: "Interpreted PRDs, FRDs, and Chinese documentation, translating requirements into clear product and design requirements.",
            },
            {
              title: "Understand the System",
              body: "Collaborated with developers to understand existing UI/UX flows, backend logic, and technical constraints, then identified how existing workflows could be adapted to Nigerian procurement habits.",
            },
            {
              title: "Structure",
              body: "Reworked information architecture, navigation, and key user flows across the product ecosystem.",
            },
            {
              title: "Design & Standardize",
              body: "Designed and standardized core experiences across web and mobile, creating reusable patterns for consistency and scalability.",
            },
            {
              title: "Iterate & Deliver",
              body: "Worked closely with Product and Engineering to refine designs, resolve implementation considerations, and support development.",
            },
          ],
        },
      ],
    },
    {
      id: "insights",
      label: "Key insights",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "Research explored the pain points healthcare professionals experience across purchasing and inventory management workflows, with a focus on how they source pharmaceutical products and interact with suppliers. We looked at their needs, behaviors, and expectations throughout the procurement journey, gaining insights that were important for shaping the product experience and adapting the platform to the Nigerian market.",
          ],
        },
        {
          type: "cards",
          columns: 4,
          tone: "accent",
          items: [
            {
              body: "Healthcare providers often rely on multiple suppliers to source the products they need.",
            },
            {
              body: "Pricing, availability, manufacturer details, product authenticity, supplier legitimacy, and regulatory information are important to purchasing decisions.",
            },
            {
              body: "Existing procurement platforms make managing large quantities of products difficult, creating friction when reviewing, organizing, and completing large orders.",
            },
            {
              body: "Healthcare providers frequently purchase the same products and need a faster way to reorder them.",
            },
            {
              body: "Unclear stock availability and limited visibility into delivery timelines make it difficult to plan purchases.",
            },
            {
              body: "Payment issues can interrupt the purchasing process and create friction at checkout.",
            },
            {
              body: "Many healthcare providers are accustomed to traditional procurement methods and may prefer them over ordering through a digital platform.",
            },
            {
              body: "Many healthcare providers are older users with limited digital familiarity, making simplicity, clarity, and ease of use critical to adoption.",
            },
          ],
        },
      ],
    },
    {
      id: "scope",
      label: "The scope",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "To design a cohesive procurement experience, understanding how the ecosystem worked as a whole was essential. MSC serves multiple users across different procurement contexts. I designed experiences across mobile procurement, desktop procurement, buyer management, and platform administration.",
          ],
        },
        {
          type: "cards",
          columns: 4,
          numbered: true,
          items: [
            {
              title: "H5 — Mobile Procurement",
              body: "The mobile-facing experience for discovering pharmaceutical products, reviewing details, managing a cart, and placing orders.",
            },
            {
              title: "PC — Desktop Procurement",
              body: "Enables pharmacies to discover and compare products, evaluate suppliers, build larger orders, and manage purchases efficiently.",
            },
            {
              title: "Buyer Center — Management",
              body: "Centralized workspace for pharmacies to manage their purchasing activities, orders, account information, and ongoing procurement needs.",
            },
            {
              title: "Admin — Platform Operations",
              body: "Operational layer for managing the marketplace, users, products, suppliers, orders, and platform-wide activities.",
            },
          ],
        },
      ],
    },
    {
      id: "process",
      label: "Design process",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "Rather than redesigning screens in isolation and immediately touching Figma, the process was driven by questions around usability, business requirements, localization, scalability, and the limitations of the existing platform. I constantly questioned how each part of the experience could work better — from how users discover and search for products to how they evaluate options, move through the procurement flow, complete purchases, and manage orders afterward.",
          ],
        },
        {
          type: "questions",
          items: [
            "How can the existing experience be redesigned to improve usability, clarity, and overall product quality without disrupting established workflows?",
            "How can search, categories, filters, and product discovery help users quickly find what they need, even when they use familiar brand names or different ways of searching?",
            "What should the flow look like from discovery and product evaluation to selection, cart, checkout, payment, and order completion?",
            "Which steps are unnecessary, confusing, repetitive, or difficult, and how can the journey be simplified without removing important information or controls?",
            "How can new requirements and features be introduced without creating additional complexity or disrupting familiar workflows?",
            "How can product, supplier, pricing, availability, and regulatory information be presented clearly without overwhelming users?",
            "How can H5, PC, Buyer Center, and Admin maintain consistency while serving different users and purposes?",
            "How can we balance user needs with business requirements, existing system logic, technical limitations, and implementation realities?",
          ],
        },
      ],
    },
    {
      id: "solution",
      label: "Solution",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "The questions raised throughout the process became the foundation for the design decisions across the product. Each solution focused on removing friction, improving clarity, and making pharmaceutical procurement more efficient.",
          ],
        },
        {
          type: "mediaSplit",
          side: "left",
          media: {
            src: mscH5,
            alt: "MSC H5: mobile storefront and product detail screen",
            width: 1600,
            height: 900,
          },
          items: [
            {
              title: "Simplifying Product Discovery",
              body: "Improved search, categories, filters, and product organization to help pharmacies find products faster and navigate large catalogs more efficiently.",
            },
            {
              title: "Improving Product Evaluation",
              body: "Structured essential product, manufacturer, supplier, pricing, availability, and regulatory information so users could make more informed purchasing decisions.",
            },
          ],
        },
        {
          type: "mediaSplit",
          side: "right",
          media: {
            src: mscPc,
            alt: "MSC PC: desktop marketplace with product categories and featured products",
            width: 1600,
            height: 900,
          },
          items: [
            {
              title: "Streamlining Procurement Flows",
              body: "Simplified the journey from product discovery to cart, checkout, payment, and order completion by reducing unnecessary steps and clarifying key actions.",
            },
          ],
        },
        {
          type: "mediaSplit",
          side: "left",
          media: {
            src: mscBuyerCenter,
            alt: "MSC Buyer Center: dashboard with purchase order status",
            width: 1600,
            height: 900,
          },
          items: [
            {
              title: "Connecting the Ecosystem",
              body: "Established consistent patterns, components, and interaction principles across H5, PC and Buyer Center while allowing each product to serve its specific users and purpose.",
            },
          ],
        },
        {
          type: "mediaSplit",
          side: "right",
          media: {
            src: mscAdmin,
            alt: "MSC Admin: platform dashboard with transaction volume, user count and product trend chart",
            width: 1600,
            height: 900,
          },
          items: [
            {
              title: "Improving Platform Operations",
              body: "Centralized key platform activities into a clearer operational workspace, making it easier for teams to manage products, suppliers, users, and orders while maintaining visibility across the marketplace.",
            },
          ],
        },
      ],
    },
    {
      id: "lessons",
      label: "Lessons learnt",
      blocks: [
        { type: "statement", text: "Principles I'll carry into my next project." },
        {
          type: "cards",
          columns: 2,
          numbered: true,
          items: [
            {
              body: "Complex projects come with layers of information, workflows, requirements, and constraints. Good design is about turning that complexity into clear, intuitive experiences that help users move forward with confidence.",
            },
            {
              body: "Asking questions, staying curious, listening to different perspectives, and communicating openly lead to better decisions. Great design rarely happens in isolation — it grows through collaboration, constructive feedback, and shared problem-solving.",
            },
          ],
        },
      ],
    },
  ],
};
