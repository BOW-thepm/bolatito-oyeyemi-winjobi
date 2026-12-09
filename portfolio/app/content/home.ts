import adebosipoBadiru from "~/assets/images/adebosipo-badiru.webp";
import sajadHaidary from "~/assets/images/sajad-haidary.webp";

/**
 * Homepage content carried over from the former portfolio (src/components at the repository
 * root): HeroSection, AboutSection, SkillBars, ToolsSection, ProjectsSection,
 * TestimonialsSection, FaqSection and ContactSection. Wording is kept as written; the few
 * adjustments are noted beside the field.
 */

export const hero = {
  meta: "Portfolio · 2026",
  availability: "Available for hire",
  /** Oversized two-part title: "Product" / "/functional designer". */
  title: { lead: "Product", trail: "/functional designer" },
  description:
    "Helping startups and brands build functional, scalable, and visually polished digital products.",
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

export const skills = {
  title: "Skills & expertise",
  aside: "(Proficiency)",
  items: [
    { name: "UI Design", level: 90, description: "Expert" },
    { name: "UX Research", level: 85, description: "Advanced" },
    { name: "Prototyping", level: 88, description: "Expert" },
    { name: "Visual Design", level: 92, description: "Expert" },
    { name: "User Testing", level: 80, description: "Skilled" },
    { name: "Wireframing", level: 95, description: "Expert" },
  ],
} as const;

export const toolkit = {
  index: "(02) Toolkit",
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
  index: "(03) Selected work",
  aside: "2024 — 2026",
  title: ["A small body of ", "considered work", "."],
} as const;

export interface Testimonial {
  name: string;
  position: string;
  company: string;
  content: string;
  avatar?: string;
}

/**
 * The two testimonials with a named, attributable source in the former portfolio.
 * The third quote there ("Amaka Obi, Product Manager, Fintech Startup") is held back until
 * the owner confirms it is genuine: it names no company and has no photo.
 */
export const testimonials = {
  index: "(04) Testimonials",
  items: [
    {
      name: "Sajad Haidary",
      position: "Technical Manager and Team Lead",
      company: "RefuCare",
      content:
        "I had the pleasure of working with Bow on the UI/UX design of our healthcare application, and I can confidently say that she is a talented and dedicated designer who brings both creativity and precision to her work. From day one, Bow showed a deep understanding of user-centered design principles and transformed complex healthcare workflows into intuitive, seamless experiences for our users. Her attention to detail, responsiveness to feedback, and collaborative spirit made the entire design process smooth and efficient.",
      avatar: sajadHaidary,
    },
    {
      name: "Adebosipo Badiru",
      position: "MD/CEO",
      company: "PaydayHub Online",
      content:
        "Working with BOW on the PaydayHub project was an absolute game-changer. She designed both our main landing page (paydayhubonline.com) and the complete customer dashboard portal with incredible attention to detail. BOW has a rare talent for balancing high-end, modern aesthetics with clean, user-centric UX. She took complex financial workflows, like user onboarding, loan applications and repayment tracking, and transformed them into seamless, intuitive screens that our users love. The landing page design immediately elevated our brand authority and boosted our conversion rates. If you need a world-class UI/UX designer who truly understands user behaviour and modern fintech branding, I cannot recommend BOW highly enough!",
      avatar: adebosipoBadiru,
    },
  ] satisfies Testimonial[],
};

export const faq = {
  index: "(05) FAQ",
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
  index: "(06) Contact",
  aside: "Let's talk",
  title: ["Have an idea? ", "Let's build it."],
  /** Former copy began "Reach out via the form, or email me directly"; this site has no form. */
  lead: "Open to freelance projects, collaborations and full-time roles. Email me directly at",
  actionLabel: "Start a conversation",
} as const;
