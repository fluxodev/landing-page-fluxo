import { toQuestionAnswers, type FaqItem, type QuestionAnswer } from "@/content";
import Accordion from "@/components/ui/Accordion";
import BrandImageMask from "@/components/ui/BrandImageMask";
import SectionShell from "./SectionShell";
import { resolveFaqPortrait } from "./faq-media";
import "@/styles/faq-section.css";

export interface FaqSectionCopy {
  title: string;
  titleLead?: string;
  titleAccent?: string;
  portraitAlt: string;
}

export interface FaqSectionProps {
  id?: string;
  items: readonly (FaqItem | QuestionAnswer)[];
  copy: FaqSectionCopy;
  defaultOpenId?: string | null;
}

/**
 * Server-rendered editorial FAQ section:
 * - Left (~58%): section title + expandable semantic Q&A list with thin dividers.
 * - Right (~42%): institutional photograph cropped into the official FLUXO Systema symbol.
 */
export default function FaqSection({
  id = "faq",
  items,
  copy,
  defaultOpenId,
}: FaqSectionProps) {
  if (items.length === 0) return null;

  const qaItems: QuestionAnswer[] = toQuestionAnswers(items as readonly FaqItem[]);
  const initialOpen = defaultOpenId === undefined ? (qaItems[0]?.id ?? null) : defaultOpenId;
  const portrait = resolveFaqPortrait();

  return (
    <SectionShell id={id} tone="dark" className="flow-faq-section">
      <div className="flow-faq-section__layout">
        <div className="flow-faq-section__content">
          <header className="flow-faq-section__header">
            <h2 id={`${id}-title`}>
              {copy.titleLead && copy.titleAccent ? (
                <>
                  {copy.titleLead} <em>{copy.titleAccent}</em>
                </>
              ) : (
                copy.title
              )}
            </h2>
          </header>

          <Accordion items={qaItems} defaultOpenId={initialOpen} />
        </div>

        <div className="flow-faq-section__media">
          <BrandImageMask
            src={portrait.src}
            alt={copy.portraitAlt}
            objectPosition={portrait.objectPosition}
            outline="subtle"
            sizes="(max-width: 740px) 84vw, (max-width: 1100px) 40vw, 500px"
          />
        </div>
      </div>
    </SectionShell>
  );
}
