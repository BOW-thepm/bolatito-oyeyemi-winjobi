import { Container } from "~/components/layout/Container";
import { PageIntro } from "~/components/layout/PageIntro";
import { Section } from "~/components/layout/Section";
import { SectionLabel } from "~/components/layout/SectionLabel";
import { Button, ButtonLink } from "~/components/ui/Button";
import { ComingSoonBadge } from "~/components/ui/StatusBadge";
import { TextLink } from "~/components/ui/TextLink";
import { pageMeta } from "~/lib/seo";

export const meta = () => pageMeta({ title: "Style guide", path: "/styleguide", noindex: true });

const colours = [
  ["canvas", "bg-canvas", "Page background"],
  ["surface", "bg-surface", "Cards and panels"],
  ["raised", "bg-raised", "Hover and nested surfaces"],
  ["line", "bg-line", "Hairline borders"],
  ["line-strong", "bg-line-strong", "Emphasised borders"],
  ["fg", "bg-fg", "Primary text · 17.7:1"],
  ["fg-muted", "bg-fg-muted", "Secondary text · 7.9:1"],
  ["fg-subtle", "bg-fg-subtle", "Tertiary text · 5.5:1"],
  ["accent", "bg-accent", "Labels, links, focus · 8.6:1"],
  ["brand", "bg-brand", "BOW logo purple · marks"],
] as const;

const typeScale = [
  ["display", "text-display", "Display"],
  ["h1", "text-h1", "Heading one"],
  ["h2", "text-h2", "Heading two"],
  ["h3", "text-h3", "Heading three"],
  ["lead", "text-lead", "Lead paragraph for page and section introductions."],
  ["body", "text-body", "Body text for reading, set in Inter at a comfortable measure."],
  ["small", "text-small", "Small text for metadata and secondary information."],
  ["label", "text-label", "Label"],
  ["caption", "text-caption", "Caption and eyebrow text"],
] as const;

function Block({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <Section aria-labelledby={id} className="border-t border-line">
      <Container>
        <SectionLabel as="h2" id={id}>
          {label}
        </SectionLabel>
        <div className="mt-block">{children}</div>
      </Container>
    </Section>
  );
}

export default function StyleGuide() {
  return (
    <>
      <PageIntro
        label="Internal"
        title="Design system"
        lead="Every token and foundation component in one place. Not linked from the site and not indexed."
      />

      <Block id="sg-colour" label="Colour">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {colours.map(([name, cls, use]) => (
            <li key={name} className="overflow-hidden card">
              <div className={`h-20 border-b border-line ${cls}`} />
              <div className="p-4">
                <p className="text-small font-medium">{name}</p>
                <p className="mt-1 text-caption text-fg-subtle">{use}</p>
              </div>
            </li>
          ))}
        </ul>
      </Block>

      <Block id="sg-type" label="Typography">
        <p className="mb-10 text-small text-fg-muted">
          Space Grotesk for headings, Inter for text. Sizes are fluid between 375px and 1440px.
        </p>
        <ul className="divide-y divide-line border-y border-line">
          {typeScale.map(([name, cls, sample]) => (
            <li key={name} className="grid gap-3 py-6 md:grid-cols-[8rem_1fr] md:items-baseline">
              <span className="text-caption text-fg-subtle">{name}</span>
              <span
                className={`${cls} ${["display", "h1", "h2", "h3"].includes(name) ? "font-display" : ""}`}
              >
                {sample}
              </span>
            </li>
          ))}
        </ul>
      </Block>

      <Block id="sg-components" label="Components">
        <div className="space-y-12">
          <div>
            <p className="text-eyebrow">Buttons</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button size="lg">Large primary</Button>
              <ButtonLink href="https://example.com">External link</ButtonLink>
              <Button disabled>Disabled</Button>
            </div>
          </div>
          <div>
            <p className="text-eyebrow">Links</p>
            <p className="mt-5 max-w-reading text-body text-fg-muted">
              Inline links like <TextLink href="/about">this internal one</TextLink> or{" "}
              <TextLink href="https://example.com">this external one</TextLink> underline on hover.
            </p>
          </div>
          <div>
            <p className="text-eyebrow">Section label</p>
            <div className="mt-5">
              <SectionLabel>The challenge</SectionLabel>
            </div>
          </div>
          <div>
            <p className="text-eyebrow">Status badge</p>
            <div className="mt-5">
              <ComingSoonBadge />
            </div>
          </div>
          <div>
            <p className="text-eyebrow">Card</p>
            <div className="mt-5 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-3">
              {["01", "02", "03"].map((n) => (
                <div key={n} className="bg-surface p-7">
                  <p className="text-label text-accent">{n}</p>
                  <p className="mt-4 font-display text-h3">Card title</p>
                  <p className="mt-2 text-small text-fg-muted">
                    Supporting text in a raised surface with a hairline border.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Block>

      <Block id="sg-space" label="Spacing and widths">
        <ul className="space-y-3 text-small text-fg-muted">
          <li>Base unit 4px · page gutter 20–40px · block gap 32–52px · section gap 72–132px</li>
          <li>Widths: reading 44rem · content 70rem · wide 88rem</li>
          <li>Radii: 6px controls · 14px cards · 20px media · pill buttons</li>
          <li>Motion: 150 / 250 / 600ms, ease-out; reduced motion removes all animation</li>
        </ul>
      </Block>
    </>
  );
}
