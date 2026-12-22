import { About } from "~/components/home/About";
import { ContactCta } from "~/components/home/ContactCta";
import { Faq } from "~/components/home/Faq";
import { Hero } from "~/components/home/Hero";
import { Services } from "~/components/home/Services";
import { Testimonials } from "~/components/home/Testimonials";
import { Toolkit } from "~/components/home/Toolkit";
import { Work } from "~/components/home/Work";
import { pageMeta } from "~/lib/seo";
import { useReveal } from "~/lib/useReveal";

export const meta = () => pageMeta({ path: "/" });

/**
 * Homepage: the former portfolio's sections and content, in its order, in the new visual
 * system. Hero → About → Services → Toolkit → Selected work → Testimonials → FAQ → Contact.
 */
export default function Home() {
  useReveal();
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Toolkit />
      <Work />
      <Testimonials />
      <Faq />
      <ContactCta />
    </>
  );
}
