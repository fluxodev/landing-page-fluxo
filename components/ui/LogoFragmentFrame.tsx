import Image from "next/image";
import { useId } from "react";
import { getLogoFragment, type LogoFragmentId } from "@/components/brand/logo-fragments";
import "@/styles/logo-fragment.css";

export interface LogoFragmentFrameProps {
  fragment: LogoFragmentId;
  src: string;
  /** Empty for decorative photography. */
  alt?: string;
  sizes: string;
  /** CSS object-position used to centre the subject inside the mask. */
  objectPosition?: string;
  className?: string;
}
/** Photo masked by one piece of the FLUXO symbol. The mask is an objectBoundingBox clipPath, so it
 *  scales with the box (aspect ratio = fragment bounds) and works with next/image `fill`.
 *  A hairline of the same path is drawn above the photo to keep the piece legible as part of the mark.
 */
export default function LogoFragmentFrame({ fragment, src, alt = "", sizes, objectPosition = "50% 50%", className = "" }: LogoFragmentFrameProps) {
  const id = `logo-fragment-${useId().replaceAll(":", "")}`;
  const { path, bounds } = getLogoFragment(fragment);
  return <div className={`logo-fragment ${className}`} data-fragment={fragment} style={{ aspectRatio: `${bounds.width} / ${bounds.height}` }}>
    <svg className="logo-fragment__defs" width="0" height="0" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={id} clipPathUnits="objectBoundingBox">
          <path d={path} transform={`scale(${1 / bounds.width} ${1 / bounds.height}) translate(${-bounds.minX} ${-bounds.minY})`} />
        </clipPath>
      </defs>
    </svg>
    <div className="logo-fragment__photo" style={{ clipPath: `url(#${id})` }}>
      <Image src={src} alt={alt} fill sizes={sizes} style={{ objectPosition }} />
    </div>
    <svg className="logo-fragment__edge" viewBox={`${bounds.minX} ${bounds.minY} ${bounds.width} ${bounds.height}`} preserveAspectRatio="none" fill="none" aria-hidden="true" focusable="false">
      <path d={path} strokeLinejoin="round" />
    </svg>
  </div>;
}
