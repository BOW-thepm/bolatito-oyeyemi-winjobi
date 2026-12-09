import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";
import { SiteHeader } from "./SiteHeader";

function renderHeader() {
  const Stub = createRoutesStub([
    { path: "/", Component: SiteHeader },
    { path: "/projects", Component: SiteHeader },
  ]);
  return render(<Stub initialEntries={["/"]} />);
}

describe("SiteHeader", () => {
  it("shows only Home and Projects in the navigation", () => {
    renderHeader();
    const primary = screen.getByRole("navigation", { name: "Primary" });
    const labels = Array.from(primary.querySelectorAll("a")).map((a) => a.textContent);
    expect(labels).toEqual(["Home", "Projects"]);
  });

  it("links the logo home with an accessible name", () => {
    renderHeader();
    const links = screen.getAllByRole("link", { name: /home/i });
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) expect(link).toHaveAttribute("href", "/");
  });

  it("opens and closes the mobile menu and reports its state", async () => {
    const user = userEvent.setup();
    renderHeader();
    const toggle = screen.getByRole("button", { name: "Open menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("navigation", { name: "Mobile" })).toBeNull();

    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(toggle).toHaveAccessibleName("Close menu");
    expect(screen.getByRole("navigation", { name: "Mobile" })).toBeVisible();

    await user.keyboard("{Escape}");
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle).toHaveFocus();
  });

  it("closes the mobile menu after navigating", async () => {
    const user = userEvent.setup();
    renderHeader();
    const toggle = screen.getByRole("button", { name: "Open menu" });
    await user.click(toggle);
    const mobile = screen.getByRole("navigation", { name: "Mobile" });
    await user.click(mobile.querySelector('a[href="/projects"]') as HTMLElement);
    expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });
});
