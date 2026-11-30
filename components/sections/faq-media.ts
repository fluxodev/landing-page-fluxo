import { existsSync } from "node:fs";
import { join } from "node:path";

/** Definitive reserved path for the dedicated institutional FAQ portrait (`public/images/faq/faq-portrait.webp`). */
export const FAQ_PORTRAIT_PATH = "/images/faq/faq-portrait.webp";

/** Authorized temporary institutional office portrait already optimised in `public/`. */
export const FAQ_FALLBACK_PORTRAIT_PATH = "/home/cta-converse-especialista/fragmento-03.webp";

export interface FaqPortraitMedia {
  src: string;
  objectPosition: string;
  isFallback: boolean;
}

/**
 * Resolves `public/images/faq/faq-portrait.webp` when present on disk;
 * falls back cleanly to an existing authorised institutional portrait without 404s.
 */
export function resolveFaqPortrait(rootDir: string = process.cwd()): FaqPortraitMedia {
  const definitiveFile = join(rootDir, "public", "images", "faq", "faq-portrait.webp");
  if (existsSync(definitiveFile)) {
    return {
      src: FAQ_PORTRAIT_PATH,
      objectPosition: "50% 24%",
      isFallback: false,
    };
  }
  return {
    src: FAQ_FALLBACK_PORTRAIT_PATH,
    objectPosition: "52% 28%",
    isFallback: true,
  };
}
