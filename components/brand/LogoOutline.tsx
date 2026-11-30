import { logoFragments, logoViewBox } from "./logo-fragments";
import "@/styles/logo-fragment.css";

/** Hairline contour of the whole symbol, built from the same fragment paths that mask the photos.
 *  Stroke only, decorative. Colour and width come from CSS (`.logo-outline`).
 */
export default function LogoOutline({ className = "" }: { className?: string }) {
  return <svg className={`logo-outline ${className}`} viewBox={`0 0 ${logoViewBox.width} ${logoViewBox.height}`} fill="none" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
    {logoFragments.map(item => <path key={item.id} d={item.path} pathLength={1} strokeLinejoin="round" />)}
  </svg>;
}
