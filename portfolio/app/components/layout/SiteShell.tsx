import { useEffect, useRef, type ReactNode } from "react";
import { useLocation } from "react-router";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { SkipLink } from "./SkipLink";
import { SmartCursor } from "~/components/ui/SmartCursor";

/**
 * Page frame shared by every route. After client-side navigation it moves focus to the
 * main landmark so keyboard and screen-reader users start at the new page's content.
 */
export function SiteShell({ children }: { children: ReactNode }) {
  const mainRef = useRef<HTMLElement>(null);
  const { pathname } = useLocation();
  const previousPath = useRef(pathname);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main id="main" ref={mainRef} tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
      <SmartCursor />
    </>
  );
}
