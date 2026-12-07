import type { ReactNode } from "react";

export interface SectionShellProps {
  id: string;
  children: ReactNode;
  tone?: "dark" | "light" | "deep";
  className?: string;
}
/** The associated SectionHeader must use `${id}-title`. */
export default function SectionShell({ id, children, tone = "dark", className = "" }: SectionShellProps) {
  return <section id={id} aria-labelledby={`${id}-title`} className={`flow-section flow-section--${tone} ${className}`}>
    <div className="flow-section__inner">{children}</div>
  </section>;
}

export interface SectionHeaderProps { id: string; title: string; eyebrow?: string; intro?: string; as?: "h1" | "h2" | "h3" }
export function SectionHeader({ id, title, eyebrow, intro, as: Heading = "h2" }: SectionHeaderProps) {
  return <header className="flow-section__header">
    {eyebrow && <p className="flow-eyebrow">{eyebrow}</p>}
    <Heading id={`${id}-title`}>{title}</Heading>
    {intro && <p className="flow-section__intro">{intro}</p>}
  </header>;
}
