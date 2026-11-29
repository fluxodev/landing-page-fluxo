import type { QuestionAnswer } from "@/content";

export default function FaqAccordion({ items }: { items: readonly QuestionAnswer[] }) {
  return <div className="flow-faq">{items.map((item) => <details key={item.id} className="flow-faq__item">
    <summary>{item.question}<span aria-hidden="true" className="flow-faq__toggle" /></summary>
    <p>{item.answer}</p>
  </details>)}</div>;
}
