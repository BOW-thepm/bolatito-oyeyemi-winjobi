import { render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";
import { NextProject } from "./NextProject";

describe("NextProject", () => {
  it("links to the next case study in the sequence", () => {
    const Stub = createRoutesStub([
      { path: "/", Component: () => <NextProject currentSlug="bubblr" /> },
    ]);
    render(<Stub initialEntries={["/"]} />);
    const nav = screen.getByRole("navigation", { name: "Next project" });
    const link = nav.querySelector("a");
    expect(link).toHaveAttribute("href", "/projects/msc");
    expect(link).toHaveTextContent("Medicare Supply Chain (MSC)");
    // MSC's year is unconfirmed, so no year is shown.
    expect(link).not.toHaveTextContent(/\d{4}/);
  });
});
