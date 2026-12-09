import { Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { cn } from "~/lib/cn";
import { Container } from "./Container";
import { primaryNav } from "./navigation";

const linkStyles = ({ isActive }: { isActive: boolean }) =>
  cn(
    "transition-colors duration-(--duration-base)",
    isActive ? "text-fg" : "text-fg-muted hover:text-fg",
  );

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close the mobile menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas">
      <Container size="wide" className="flex h-(--header-height) items-center justify-between">
        <Link
          to="/"
          className="flex items-center"
          aria-label="BOW — Bolatito Oyeyemi Winjobi, home"
        >
          <img src="/brand/bow-logo.svg" alt="" width={866} height={274} className="h-7 w-auto" />
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-10 text-small">
            {primaryNav.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className={linkStyles}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="-mr-2 grid size-11 place-items-center rounded-pill text-fg md:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </Container>

      <nav
        id={menuId}
        aria-label="Mobile"
        hidden={!open}
        className="fixed inset-x-0 top-(--header-height) bottom-0 bg-canvas md:hidden"
      >
        <Container size="wide" className="pt-10">
          <ul className="flex flex-col gap-2">
            <li>
              <NavLink to="/" end className={(s) => cn(linkStyles(s), "block py-3 text-h2")}>
                Home
              </NavLink>
            </li>
            {primaryNav.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className={(s) => cn(linkStyles(s), "block py-3 text-h2")}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </Container>
      </nav>
    </header>
  );
}
