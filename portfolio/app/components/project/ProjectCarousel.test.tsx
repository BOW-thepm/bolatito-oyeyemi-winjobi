import { fireEvent, render, screen, within } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";
import { projects } from "~/content/projects";
import { ProjectCarousel } from "./ProjectCarousel";

function renderCarousel() {
  const Stub = createRoutesStub([
    { path: "/", Component: () => <ProjectCarousel projects={projects} /> },
  ]);
  return render(<Stub initialEntries={["/"]} />);
}

describe("ProjectCarousel", () => {
  it("lists all eight projects in order, case studies first", () => {
    renderCarousel();
    const list = screen.getByRole("list", { hidden: false });
    const items = within(list).getAllByRole("listitem");
    expect(items).toHaveLength(8);
    expect(items.map((li) => li.id)).toEqual(projects.map((p) => `project-${p.slug}`));
  });

  it("links case studies and leaves coming-soon projects unlinked", () => {
    renderCarousel();
    for (const p of projects) {
      const item = document.getElementById(`project-${p.slug}`)!;
      const link = item.querySelector("a");
      if (p.status === "case-study") expect(link).toHaveAttribute("href", `/projects/${p.slug}`);
      else {
        expect(link).toBeNull();
        expect(item).toHaveTextContent(/coming soon/i);
      }
    }
  });

  it("turns with the buttons and arrow keys and announces the front project", () => {
    renderCarousel();
    const live = screen.getByText(/1 of 8/, { selector: "[aria-live]" });
    expect(live).toHaveTextContent("Bubblr, 1 of 8");
    fireEvent.click(screen.getByRole("button", { name: "Next project" }));
    expect(live).toHaveTextContent("PaydayHub, 2 of 8");
    fireEvent.click(screen.getByRole("button", { name: "Previous project" }));
    fireEvent.click(screen.getByRole("button", { name: "Previous project" }));
    expect(live).toHaveTextContent("RefuCare, coming soon, 8 of 8");
    fireEvent.keyDown(screen.getByRole("button", { name: "Next project" }), {
      key: "ArrowRight",
    });
    expect(live).toHaveTextContent("Bubblr, 1 of 8");
  });

  it("hides unconfirmed case-study meta and shows confirmed coming-soon meta", () => {
    renderCarousel();
    for (const p of projects) {
      const text = document.getElementById(`project-${p.slug}`)!.textContent ?? "";
      if (p.status === "case-study") expect(text).not.toMatch(/·|\b20\d\d\b/);
      else expect(text).toContain(`${p.meta.category} · ${p.meta.year}`);
    }
  });
});
