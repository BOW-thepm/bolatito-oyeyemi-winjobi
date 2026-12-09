import "@fontsource-variable/inter";
import "@fontsource-variable/inter/wght-italic.css";
import "@fontsource-variable/space-grotesk";
import interLatin from "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url";
import spaceGroteskLatin from "@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2?url";
import type { ReactNode } from "react";
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import type { Route } from "./+types/root";
import { SiteShell } from "./components/layout/SiteShell";
import { PageIntro } from "./components/layout/PageIntro";
import { IntroOverlay, introScript } from "./components/brand/Intro";
import "./styles/app.css";

export const links: Route.LinksFunction = () => [
  { rel: "preload", href: interLatin, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
  {
    rel: "preload",
    href: spaceGroteskLatin,
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  },
  { rel: "icon", href: "/brand/icon-32.png", sizes: "32x32", type: "image/png" },
  { rel: "icon", href: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
  { rel: "apple-touch-icon", href: "/brand/apple-touch-icon.png" },
];

export function Layout({ children }: { children: ReactNode }) {
  return (
    // The head script adds classes to <html> before hydration.
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0a0a0c" />
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <Meta />
        <Links />
      </head>
      <body>
        <IntroOverlay />
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <SiteShell>
      <Outlet />
    </SiteShell>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  return (
    <SiteShell>
      <PageIntro
        label={notFound ? "404" : "Error"}
        title={notFound ? "This page doesn't exist." : "Something went wrong."}
        lead={notFound ? undefined : "Please refresh the page or try again in a moment."}
      />
    </SiteShell>
  );
}
