import { describe, expect, it } from "vitest";
import { testimonials, testimonialsFor } from "./testimonials";

describe("testimonials", () => {
  it("keeps Nnamdi Chidozie Nna's letter exactly as supplied, for Property Boss", () => {
    expect(testimonialsFor("property-boss")).toEqual([
      expect.objectContaining({
        name: "Nnamdi Chidozie Nna",
        role: "Founder & Chief Executive Officer",
        company: "PropertyBoss",
        quote: [
          "Working with Bolatito on the product design for PropertyBoss Africa Limited has been an absolute pleasure. From the outset, she showed professionalism, deep expertise, and a proactive hands-on approach to every stage of our design process.",
          "She brought thoughtful solutions to the table to make navigating PropertyBoss seamless for our users. Any team looking for a dedicated, sharp, and user-focused product designer would be lucky to have her.",
        ],
      }),
    ]);
  });

  it("holds only attributed letters, each with a unique id", () => {
    expect(testimonials.map((t) => t.name)).toEqual([
      "Sajad Haidary",
      "Adebosipo Badiru",
      "Nnamdi Chidozie Nna",
    ]);
    expect(new Set(testimonials.map((t) => t.id)).size).toBe(testimonials.length);
    for (const t of testimonials) expect(t.quote.join("").length).toBeGreaterThan(0);
  });
});
