import type { ContentBlock } from "@/content";

export default function ProcessTimeline({ items }: { items: readonly ContentBlock[] }) {
  return <ol className="flow-timeline">{items.map((item, index) => <li key={item.id}>
    <span className="flow-timeline__number">{String(index + 1).padStart(2, "0")}</span>
    <div><h3>{item.title}</h3><p>{item.text}</p></div>
  </li>)}</ol>;
}
