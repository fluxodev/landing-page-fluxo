import { Code2, PenTool, Rocket, Search, TrendingUp } from "lucide-react";
import type { MethodologyIcon, MethodologyStep } from "@/content/types";
import SectionShell, { SectionHeader } from "./SectionShell";
import ProcessStepCard from "./ProcessStepCard";
import ProcessTimeline from "./ProcessTimeline";
import "@/styles/process-section.css";

export interface ProcessSectionProps {
  id?: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  items: readonly MethodologyStep[];
}

function renderStepIcon(icon: MethodologyIcon) {
  const iconProps = { size: 64, strokeWidth: 1.25, "aria-hidden": true as const, focusable: "false" as const };
  switch (icon) {
    case "Search":
      return <Search {...iconProps} />;
    case "PenTool":
      return <PenTool {...iconProps} />;
    case "Code2":
      return <Code2 {...iconProps} />;
    case "Rocket":
      return <Rocket {...iconProps} />;
    case "TrendingUp":
      return <TrendingUp {...iconProps} />;
  }
}

/**
 * Server composition of the methodology section (#processo).
 * Keeps section shell, headings, cards and Lucide SVG icons server-rendered,
 * delegating only scroll progress and responsive path measurement to ProcessTimeline.
 */
export default function ProcessSection({
  id = "processo",
  eyebrow,
  title,
  intro,
  items,
}: ProcessSectionProps) {
  if (items.length === 0) return null;

  return (
    <SectionShell id={id} tone="dark" className="flow-roadmap">
      <SectionHeader id={id} eyebrow={eyebrow} title={title} intro={intro} />
      <ProcessTimeline label={title}>
        {items.map((item, index) => (
          <ProcessStepCard
            key={item.id}
            id={item.id}
            number={String(index + 1).padStart(2, "0")}
            title={item.title}
            description={item.text}
            icon={renderStepIcon(item.icon)}
          />
        ))}
      </ProcessTimeline>
    </SectionShell>
  );
}
