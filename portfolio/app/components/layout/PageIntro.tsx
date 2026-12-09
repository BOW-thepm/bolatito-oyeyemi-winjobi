import type { ReactNode } from "react";
import { Container } from "./Container";
import { SectionLabel } from "./SectionLabel";

/** Opening block for a page: label, single h1, optional lead paragraph. */
export function PageIntro({
  label,
  title,
  lead,
  children,
}: {
  label: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <Container className="pt-[calc(var(--spacing-section)*0.9)] pb-section">
      <SectionLabel>{label}</SectionLabel>
      <h1 className="mt-6 max-w-[16ch] text-h1">{title}</h1>
      {lead && <p className="mt-6 max-w-reading text-lead text-fg-muted">{lead}</p>}
      {children}
    </Container>
  );
}
