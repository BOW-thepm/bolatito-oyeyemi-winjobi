/**
 * Homepage content carried over from the former portfolio (src/components at the repository
 * root): HeroSection, AboutSection, SkillBars (now Services), ToolsSection, ProjectsSection,
 * TestimonialsSection, FaqSection and ContactSection. Wording is kept as written; the few
 * adjustments are noted beside the field.
 */

export const hero = {
  meta: "Portfolio · 2026",
  availability: "Available for hire",
  /**
   * Editorial headline (owner direction, December 2026), replacing the former oversized
   * "Product / functional designer": "Product [portrait] Designer / based in [Lagos] Lagos".
   */
  title: { lead: "Product", trail: "Designer", basedIn: "based in", city: "Lagos" },
  /** Lagos, Nigeria: shown as a small detail beside the headline's strokes. */
  coordinates: "6.5244° N, 3.3792° E",
  /** Former line, shortened (owner's request for less text). */
  description: "Functional, scalable and polished digital products for startups and brands.",
  primaryAction: { label: "Start a project", href: "/#contact" },
  /** Former site linked this to Behance; it now opens the work section on this page. */
  secondaryAction: { label: "View work", href: "/#work" },
  /** The former hero's figures, shown as written there. Awaiting owner confirmation. */
  stats: [
    { value: "03", label: "Years" },
    { value: "10+", label: "Projects" },
    { value: "UI · UX", label: "Discipline" },
  ],
} as const;

export const about = {
  index: "(01) About",
  aside: "Designer · Researcher",
  /** "Designing with empathy, shipping with intent." with the two key words set in italic. */
  title: ["Designing with ", "empathy", ", shipping with ", "intent", "."],
  formalEducation: ["B.Sc. Biotechnology — (IUSEBA)"],
  resumeLabel: "Download résumé",
  processLabel: "See process",
} as const;

/**
 * Services (owner revision, December 2026): replaces the former "Skills & expertise" bars and
 * their scores. Section 02, after About. Five services, each shown with genuine work from the
 * portfolio's own case studies (components/home/Services.tsx). Copy written for this portfolio.
 */
export const services = {
  index: "(02) Services",
  aside: "Five disciplines",
  title: ["From problem ", "to prototype", "."],
  intro: "Five ways I help teams shape products, each shown through real work.",
  items: [
    {
      id: "product-design",
      title: "Product Design",
      description:
        "From problem to interface: who it's for and what it must solve, then the brand, journeys and screens, through to a clickable prototype.",
    },
    {
      id: "web-mobile",
      title: "Web & Mobile UX/UI Design",
      description:
        "Landing pages, dashboards and app screens with a clear hierarchy, so key information and actions stay within reach on any screen.",
    },
    {
      id: "audit-redesign",
      title: "UX Audit & Product Redesign",
      description:
        "Reworking an existing product's structure and key flows within its requirements and constraints, removing friction without disrupting established workflows.",
    },
    {
      id: "design-systems",
      title: "Design Systems",
      description:
        "Typography, colour tokens and reusable patterns, kept consistent across platforms so every new screen belongs.",
    },
    {
      id: "prototyping",
      title: "Prototyping",
      description:
        "Clickable prototypes a team can walk through before anything is built, while changes are still easy.",
    },
  ],
} as const;

export const toolkit = {
  index: "(03) Toolkit",
  aside: "Daily drivers",
  title: ["Tools that shape ", "the work", "."],
  tools: [
    "Figma",
    "FigJam",
    "Sketch",
    "Draw.io",
    "Jira",
    "Linear",
    "Plane",
    "Notion",
    "Slack",
    "Discord",
    "Zoom",
    "Google Meet",
    "Microsoft Teams",
    "DingTalk",
    "Google Forms",
    "UserTesting",
    "X-Mind",
    "Design System",
  ],
} as const;

export const work = {
  index: "(04) Selected work",
  aside: "2024 — 2026",
  title: ["A small body of ", "considered work", "."],
} as const;

/**
 * Testimonials section: the letters themselves are in content/testimonials.ts (verbatim). The
 * introduction ("Kind words", "Letters from collaborators") is the owner's (December 2026);
 * the supporting line is new copy describing who the letters come from.
 */
export const testimonials = {
  index: "(05) Testimonials",
  eyebrow: "Kind words",
  title: ["Letters from ", "collaborators"],
  intro: "From the founders and team leads I've designed alongside. Open one to read it.",
};

export const faq = {
  index: "(06) FAQ",
  aside: "Common questions",
  title: ["Answers, ", "before you ask", "."],
  /** Former copy ended "Send it through the contact form."; this site has no form. */
  lead: "A few things I get asked most often. Don't see yours? Send it through by email.",
  items: [
    {
      q: "What kind of projects do you take on?",
      a: "I focus on product design for web and mobile — SaaS dashboards, fintech, healthcare, e-commerce, and brand-driven marketing sites. If a problem is worth solving and the team is thoughtful, I want to hear about it.",
    },
    {
      q: "How do you collaborate with Product Managers and Engineers?",
      a: "Design is a team sport. I work closely with product managers to define requirements and success metrics while partnering with engineers throughout implementation to ensure designs are technically feasible and accurately translated into production. I stay involved beyond handoff through design QA and iteration.",
    },
    {
      q: "What design principles guide your work?",
      a: "I believe great products are built through intentional design decisions rather than visual trends. My work emphasizes usability, accessibility, scalability, clear information architecture, thoughtful interaction design, and systems thinking—ensuring every interface has purpose and every interaction feels natural.",
    },
    {
      q: "Do you work with early-stage startups?",
      a: "Yes — I love the zero-to-one phase. I help founders shape the product story, validate flows with real users, and ship a first version that feels considered rather than thrown together.",
    },
    {
      q: "What do you need from me to get started?",
      a: "A short brief about the problem, who it is for, and what success looks like. Existing assets, research, or a working prototype help but are not required. We figure out the rest together.",
    },
    {
      q: "How do you measure whether a design is successful?",
      a: "Success isn't measured by aesthetics alone. I evaluate designs based on how effectively they solve user problems, reduce friction, improve task completion, support business objectives, and create experiences that users can navigate confidently with minimal effort.",
    },
  ],
} as const;

export const contact = {
  index: "(07) Contact",
  aside: "Let's talk",
  title: ["Have an idea? ", "Let's build it."],
  /** Former copy began "Reach out via the form, or email me directly"; this site has no form. */
  lead: "Open to freelance projects, collaborations and full-time roles. Email me directly at",
  actionLabel: "Start a conversation",
} as const;
