import type { QuestionAnswer } from "@/content";
import Accordion from "@/components/ui/Accordion";

export interface FaqAccordionProps {
  items: readonly QuestionAnswer[];
  defaultOpenId?: string | null;
}

export default function FaqAccordion({ items, defaultOpenId = null }: FaqAccordionProps) {
  return <Accordion items={items} defaultOpenId={defaultOpenId} />;
}
