import Image from "next/image";
import { useId } from "react";
import { logoFragments } from "@/components/brand/logo-fragments";
import type { TestimonialItem } from "@/content/testimonials";
import type { TestimonialCardPose } from "./testimonial-carousel-state";

export type { TestimonialCardPose };

export interface TestimonialCardProps {
  item: TestimonialItem;
  pose?: TestimonialCardPose;
  priority?: boolean;
  onSelect?: () => void;
  className?: string;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "FX";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Card editorial reutilizável de depoimento (Mineral Glass).
 * - Esquerda: aspas editoriais, citação em destaque, nome e cargo/contexto.
 * - Direita: foto 1000 × 1500 (2:3) aplicada diretamente no container principal (sem sub-container).
 * - Canto superior direito: recorte negativo ("mordida") no formato oficial da logo Systema da FLUXO.
 */
export default function TestimonialCard({
  item,
  pose = "static",
  priority = false,
  onSelect,
  className = "",
}: TestimonialCardProps) {
  const maskId = `testimonial-bite-${useId().replaceAll(":", "")}`;
  const interactiveWing = (pose === "prev" || pose === "next") && Boolean(onSelect);
  const initials = getInitials(item.author);

  return (
    <figure
      className={`testimonial-card${interactiveWing ? " testimonial-card--wing" : ""}${className ? ` ${className}` : ""}`}
      data-pose={pose}
      data-glow={item.glowTone ?? "mint"}
      style={{
        maskImage: `url(#${maskId})`,
        WebkitMaskImage: `url(#${maskId})`,
      }}
      onClick={interactiveWing ? onSelect : undefined}
    >
      <svg
        className="testimonial-card__mask-defs"
        width="0"
        height="0"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <mask id={maskId} maskContentUnits="objectBoundingBox">
            <rect x="0" y="0" width="1" height="1" fill="white" />
            <g
              transform="translate(0.8058 -0.0375) scale(0.0005217 0.0008956)"
              fill="black"
              stroke="black"
              strokeWidth="3"
              strokeLinejoin="round"
            >
              {logoFragments.map((fragment) => (
                <path key={fragment.id} d={fragment.path} />
              ))}
            </g>
          </mask>
        </defs>
      </svg>

      <div className="testimonial-card__body">
        <div className="testimonial-card__content">
          <svg
            className="testimonial-card__quote-mark"
            width="44"
            height="34"
            viewBox="0 0 44 34"
            fill="none"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M13.6 34H0V21.2C0 14.13 1.72 8.72 5.16 4.96C8.68 1.2 13.76 -0.4 20.4 0.16V8.48C16.4 8.48 13.52 9.48 11.76 11.48C10.08 13.48 9.28 16.32 9.36 20H18.4V34H13.6ZM39.2 34H25.6V21.2C25.6 14.13 27.32 8.72 30.76 4.96C34.28 1.2 39.36 -0.4 44 0.16V8.48C41.2 8.56 38.92 9.56 37.16 11.48C35.48 13.48 34.68 16.32 34.76 20H44V34H39.2Z"
              fill="currentColor"
            />
          </svg>

          <blockquote className="testimonial-card__quote">
            <p>{item.quote}</p>
          </blockquote>

          <figcaption className="testimonial-card__author">
            <strong className="testimonial-card__name">{item.author}</strong>
            <span className="testimonial-card__role">{item.role}</span>
          </figcaption>
        </div>

        <div className="testimonial-card__media">
          {item.photo ? (
            <div className="testimonial-card__person">
              <Image
                src={item.photo.src}
                alt={pose === "active" || pose === "static" ? item.photo.alt : ""}
                fill
                sizes="(max-width: 760px) 62vw, 300px"
                priority={priority}
                style={{ objectPosition: item.photo.objectPosition ?? "50% 14%" }}
              />
            </div>
          ) : (
            <div className="testimonial-card__person-placeholder" aria-hidden="true">
              <span className="testimonial-card__initials">{initials}</span>
            </div>
          )}
        </div>
      </div>
    </figure>
  );
}
