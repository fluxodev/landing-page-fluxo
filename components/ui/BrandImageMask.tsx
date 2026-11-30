import Image from "next/image";
import { useId, type CSSProperties } from "react";
import { logoFragments, logoSymbolBounds } from "@/components/brand/logo-fragments";
import "@/styles/logo-fragment.css";

export type BrandImageOutline = boolean | "subtle" | "accent" | "facets";

export interface BrandImageMaskProps {
  /** Image path in `public/` (or configured remote domain). Renders a neutral mineral surface if omitted. */
  src?: string | null;
  /** Accessible image description. Pass `""` when the photograph is purely decorative. */
  alt: string;
  className?: string;
  /** CSS `object-position` used to frame vertical or horizontal subjects without distortion. */
  objectPosition?: string;
  /** Responsive `sizes` hint for `next/image`. */
  sizes?: string;
  /** Preload only when placed in the initial viewport fold. */
  priority?: boolean;
  /** Optional hairline mineral contour around the official Systema geometry. */
  outline?: BrandImageOutline;
}

/**
 * Shared component that crops a single photograph to the exact official FLUXO Systema symbol.
 * Reuses `logoFragments` / `logoSymbolBounds` derived from `systema-assembly.ts` — never redrawn.
 */
export default function BrandImageMask({
  src,
  alt,
  className = "",
  objectPosition = "50% 50%",
  sizes = "(max-width: 740px) 88vw, (max-width: 1100px) 42vw, 520px",
  priority = false,
  outline = "subtle",
}: BrandImageMaskProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const maskId = `brand-symbol-mask-${uid}`;
  const bounds = logoSymbolBounds;
  const decorative = alt.trim().length === 0;
  const outlineMode = outline === true ? "subtle" : outline;
  const maskStyle: CSSProperties = {
    maskImage: `url(#${maskId})`,
    WebkitMaskImage: `url(#${maskId})`,
  };

  return (
    <div
      className={`brand-image-mask${className ? ` ${className}` : ""}`}
      data-outline={String(outlineMode)}
      style={{ aspectRatio: `${bounds.width} / ${bounds.height}` }}
      aria-hidden={decorative ? "true" : undefined}
    >
      <svg
        className="brand-image-mask__defs"
        width="0"
        height="0"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <mask id={maskId} maskUnits="objectBoundingBox" maskContentUnits="objectBoundingBox">
            <g
              transform={`scale(${1 / bounds.width} ${1 / bounds.height}) translate(${-bounds.minX} ${-bounds.minY})`}
              fill="white"
              stroke="white"
              strokeWidth="0.7"
              strokeLinejoin="round"
            >
              {logoFragments.map((item) => (
                <path key={item.id} d={item.path} />
              ))}
            </g>
          </mask>
        </defs>
      </svg>

      {outlineMode !== false && (
        <svg
          className="brand-image-mask__perimeter"
          viewBox={`${bounds.minX} ${bounds.minY} ${bounds.width} ${bounds.height}`}
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          {logoFragments.map((item) => (
            <path key={item.id} d={item.path} strokeLinejoin="round" />
          ))}
        </svg>
      )}

      <div className="brand-image-mask__surface" style={maskStyle}>
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            style={{ objectPosition }}
          />
        ) : (
          <div className="brand-image-mask__fallback" aria-hidden="true" />
        )}
      </div>

      {outlineMode === "facets" && (
        <svg
          className="brand-image-mask__facets"
          viewBox={`${bounds.minX} ${bounds.minY} ${bounds.width} ${bounds.height}`}
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          {logoFragments.map((item) => (
            <path key={item.id} d={item.path} strokeLinejoin="round" />
          ))}
        </svg>
      )}
    </div>
  );
}
