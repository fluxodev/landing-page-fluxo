import { siteConfig } from "./config";

const SITE_ORIGIN = new URL(siteConfig.url).origin;

/**
 * Normaliza um caminho interno para a forma canônica do projeto:
 * - sempre inicia com "/";
 * - sem query string nem fragmento;
 * - barras duplicadas colapsadas;
 * - sem barra final (exceto a raiz "/").
 *
 * Aceita URLs absolutas apenas do domínio preferencial. Rejeita outros hosts,
 * URLs protocol-relative ("//host"), esquemas não-HTTP e segmentos "." / "..".
 */
export function normalizePath(input: string): string {
  const raw = input.trim();
  if (raw === "") return "/";

  let pathname: string;
  if (/^[a-z][a-z0-9+.-]*:/i.test(raw)) {
    const parsed = new URL(raw);
    if (parsed.origin !== SITE_ORIGIN) {
      throw new Error(`URL fora do domínio preferencial: ${raw}`);
    }
    pathname = parsed.pathname;
  } else {
    if (raw.startsWith("//") || raw.startsWith("\\")) {
      throw new Error(`Caminho protocol-relative não permitido: ${raw}`);
    }
    pathname = raw.split(/[?#]/, 1)[0];
  }

  const segments = pathname.split("/").filter(Boolean);
  if (segments.some((s) => s === "." || s === ".." || s.includes("\\"))) {
    throw new Error(`Segmento de caminho inválido: ${raw}`);
  }
  return segments.length === 0 ? "/" : `/${segments.join("/")}`;
}

/** Gera a URL absoluta canônica (HTTPS, domínio preferencial) para um caminho interno. */
export function absoluteUrl(path: string = "/"): string {
  const normalized = normalizePath(path);
  return normalized === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${normalized}`;
}

/** Alias semântico de absoluteUrl para uso em `alternates.canonical`. */
export const canonicalUrl = absoluteUrl;
