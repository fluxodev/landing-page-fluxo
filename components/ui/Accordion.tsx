"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Minus, Plus } from "lucide-react";
import type { QuestionAnswer } from "@/content/types";
import "@/styles/faq-section.css";

export interface AccordionItemProps {
  id: string;
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  onKeyNavigate?: (event: KeyboardEvent<HTMLButtonElement>) => void;
  buttonRef?: (element: HTMLButtonElement | null) => void;
  headingLevel?: "h3" | "h4";
  scopeId: string;
}

export function AccordionItem({
  id,
  question,
  answer,
  isOpen,
  onToggle,
  onKeyNavigate,
  buttonRef,
  headingLevel = "h3",
  scopeId,
}: AccordionItemProps) {
  const triggerId = `${scopeId}-trigger-${id}`;
  const panelId = `${scopeId}-panel-${id}`;
  const HeadingTag = headingLevel;

  return (
    <div className="flow-accordion__item" data-open={isOpen}>
      <HeadingTag className="flow-accordion__heading">
        <button
          ref={buttonRef}
          type="button"
          id={triggerId}
          className="flow-accordion__trigger"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          onKeyDown={onKeyNavigate}
        >
          <span className="flow-accordion__question">{question}</span>
          <span className="flow-accordion__icon" aria-hidden="true">
            <Plus size={20} strokeWidth={1.75} className="flow-accordion__icon-svg flow-accordion__icon-svg--plus" />
            <Minus size={20} strokeWidth={1.75} className="flow-accordion__icon-svg flow-accordion__icon-svg--minus" />
          </span>
        </button>
      </HeadingTag>

      <div
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        aria-hidden={!isOpen}
        className="flow-accordion__panel"
        data-open={isOpen}
      >
        <div className="flow-accordion__panel-inner">
          <p className="flow-accordion__answer">{answer}</p>
        </div>
      </div>
    </div>
  );
}

export interface AccordionProps {
  items: readonly QuestionAnswer[];
  /** Item open initially (`null` starts with all items collapsed). */
  defaultOpenId?: string | null;
  headingLevel?: "h3" | "h4";
  className?: string;
}

/**
 * Reusable accessible single-open accordion.
 * All questions and answers remain rendered in the initial SSR HTML for SEO/AEO/GEO.
 */
export default function Accordion({
  items,
  defaultOpenId = null,
  headingLevel = "h3",
  className = "",
}: AccordionProps) {
  const scopeId = `accordion-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);
  const triggersRef = useRef<(HTMLButtonElement | null)[]>([]);

  if (items.length === 0) return null;

  const handleKeyNavigate = (index: number) => (event: KeyboardEvent<HTMLButtonElement>) => {
    const total = items.length;
    if (total <= 1) return;
    let nextIndex = -1;
    if (event.key === "ArrowDown") nextIndex = (index + 1) % total;
    else if (event.key === "ArrowUp") nextIndex = (index - 1 + total) % total;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = total - 1;

    if (nextIndex >= 0) {
      event.preventDefault();
      triggersRef.current[nextIndex]?.focus();
    }
  };

  return (
    <div className={`flow-accordion${className ? ` ${className}` : ""}`}>
      {items.map((item, index) => {
        const isOpen = openId === item.id;
        return (
          <AccordionItem
            key={item.id}
            id={item.id}
            question={item.question}
            answer={item.answer}
            isOpen={isOpen}
            onToggle={() => setOpenId((current) => (current === item.id ? null : item.id))}
            onKeyNavigate={handleKeyNavigate(index)}
            buttonRef={(el) => {
              triggersRef.current[index] = el;
            }}
            headingLevel={headingLevel}
            scopeId={scopeId}
          />
        );
      })}
    </div>
  );
}
