import { Link } from "react-router";
import { FooterLogo } from "~/components/brand/BrandLockup";
import { profile } from "~/content/profile";
import { TextLink } from "~/components/ui/TextLink";
import { Container } from "./Container";
import { footerNav } from "./navigation";
import { ArrowUp } from "lucide-react";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line">
      <Container size="wide" className="pt-section pb-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <FooterLogo />
            <p className="mt-8 max-w-sm text-body text-fg-muted">{profile.summary}</p>
          </div>

          <nav aria-label="Footer" className="md:col-span-2">
            <h2 className="font-sans text-eyebrow">Navigate</h2>
            <ul className="mt-5 space-y-3 text-small">
              {footerNav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-fg-muted transition-colors hover:text-fg">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="font-sans text-eyebrow">Contact</h2>
            <ul className="mt-5 space-y-3 text-small">
              <li>
                <TextLink href={`mailto:${profile.email}`} className="text-fg">
                  {profile.email}
                </TextLink>
              </li>
              <li className="text-fg-muted">{profile.location}</li>
            </ul>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-small">
              {profile.social.map((s) => (
                <li key={s.label}>
                  <TextLink href={s.href} className="text-fg-muted hover:text-fg">
                    {s.label}
                  </TextLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-line pt-6 text-caption text-fg-subtle sm:flex-row sm:justify-between">
          <p>
            © {year} {profile.name}
          </p>
          <a
            href="#main"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0 });
              document.getElementById("main")?.focus({ preventScroll: true });
            }}
            className="inline-flex items-center gap-2 tracking-[0.2em] uppercase transition-colors hover:text-fg"
          >
            Back to top
            <ArrowUp aria-hidden className="size-3.5" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
