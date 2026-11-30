import Image from "next/image";
import HorizontalScroller from "@/components/ui/HorizontalScroller";
import { homeSectionCopy, type HomeReview } from "@/content/home-sections";

export default function ReviewCarousel({ id, label, items }: { id: string; label: string; items: readonly HomeReview[] }) {
  if (!items.length) return null;
  return <HorizontalScroller id={id} label={label} labels={homeSectionCopy.carousel}>
    {items.map((item) => <figure className="flow-review" key={item.id}>
      <span className="flow-review__mark" aria-hidden="true">“</span>
      <blockquote><p>{item.quote}</p></blockquote>
      <figcaption>{item.photo && <Image src={item.photo.src} alt={item.photo.alt} width={item.photo.width} height={item.photo.height} className="flow-review__photo" />}<strong>{item.author}</strong><span>{item.role} · {item.company}</span></figcaption>
    </figure>)}
  </HorizontalScroller>;
}
