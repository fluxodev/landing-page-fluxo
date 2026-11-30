import type { LogoFragmentId } from "@/components/brand/logo-fragments";

export interface ConversationCtaPhoto {
  fragment: LogoFragmentId;
  /** Optimised derivative of the supplied original (same basename, .webp). */
  src: string;
  alt: string;
  objectPosition: string;
}
const dir = "/home/cta-converse-especialista";
/** Presentation data for the CTA cluster. Originals (fragmento-0N.jpeg/png) stay untouched in the
 *  same folder; two originals weigh 15–16 MB, so the WebP masters are served.
 *  Photos are decorative until editorial captions are provided, hence empty alt text.
 */
export const conversationCtaPhotos: readonly ConversationCtaPhoto[] = [
  { fragment: "fold", src: `${dir}/fragmento-03.jpeg`, alt: "", objectPosition: "58% 14%" },
  { fragment: "arm", src: `${dir}/fragmento-02.webp`, alt: "", objectPosition: "50% 6%" },
  { fragment: "wing", src: `${dir}/fragmento-04.webp`, alt: "", objectPosition: "50% 38%" },
  { fragment: "crossbar", src: `${dir}/fragmento-01.webp`, alt: "", objectPosition: "50% 38%" },
];
