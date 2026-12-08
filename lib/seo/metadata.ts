import { DEFAULT_LOCALE, type Locale } from "../../i18n/locales";
import { isPreviewEnvironment } from "./environment";
import type { Metadata, MetadataRoute } from "next";
import { siteConfig, type OpenGraphImage } from "./config";
import { getAllRoutes, getPublishedRoutes, getRoute, type RouteDefinition, type RoutePath } from "./routes";
import { absoluteUrl, normalizePath } from "./url";

/** Robots para páginas indexáveis. */
export const INDEXABLE_ROBOTS = { index: true, follow: true } as const satisfies Metadata["robots"];

/** Robots para páginas não publicadas, laboratório ou utilitárias. */
export const NOINDEX_ROBOTS = { index: false, follow: false } as const satisfies Metadata["robots"];

/**
 * Metadata padrão para o layout raiz (`app/layout.tsx`).
 * Não inclui `keywords` (ignorada pelo Google Search) nem imagem OG legada.
 */
export function buildDefaultMetadata(locale: Locale = DEFAULT_LOCALE): Metadata {
  const image = siteConfig.defaultOgImage;
  const route = getAllRoutes().find(route => route.id === "home" && route.locale === locale)!;
  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: route.title,
      template: `%s | ${siteConfig.name}`,
    },
    description: route.description,
    applicationName: siteConfig.name,
    icons: {
      icon: [
        { url: "/favicon.ico", type: "image/x-icon", sizes: "16x16 32x32 48x48 96x96 256x256" },
        { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
        { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
      ],
      apple: [{ url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" }],
    },
    authors: [{ name: siteConfig.name, url: absoluteUrl("/") }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    openGraph: buildOpenGraph({
      title: route.title,
      description: route.description,
      url: absoluteUrl(route.path),
      image,
      locale,
    }),
    twitter: buildTwitter({
      title: route.title,
      description: route.description,
      image: siteConfig.defaultTwitterImage ?? image,
    }),
    robots: isPreviewEnvironment() ? NOINDEX_ROBOTS : INDEXABLE_ROBOTS,
  };
}

export type PageMetadataInput = {
  /** Caminho interno da página (será normalizado e convertido em canonical absoluto). */
  path: string;
  /** Title completo; aplicado como `title.absolute` para não depender do template do layout. */
  title: string;
  description: string;
  /** `false` aplica noindex,nofollow. Padrão: `true`. */
  index?: boolean;
  /** Imagem OG específica. Padrão: `siteConfig.defaultOgImage` (se houver). */
  image?: OpenGraphImage;
  openGraphType?: "website" | "article";
  locale?: Locale;
  languages?: Record<string, string>;
};

/**
 * Metadata completa de uma página. Next.js faz merge raso: um `openGraph` na
 * página substitui integralmente o do layout; por isso todos os campos OG/Twitter
 * são reemitidos aqui.
 */
export function buildPageMetadata(input: PageMetadataInput): Metadata {
  const url = absoluteUrl(input.path);
  const image = input.image ?? siteConfig.defaultOgImage;
  return {
    title: { absolute: input.title },
    description: input.description,
    alternates: { canonical: url, ...(input.languages ? {languages: input.languages} : {}) },
    openGraph: buildOpenGraph({
      title: input.title,
      description: input.description,
      url,
      image,
      type: input.openGraphType,
      locale: input.locale,
    }),
    twitter: buildTwitter({ title: input.title, description: input.description, image: input.image ?? siteConfig.defaultTwitterImage ?? image }),
    robots: input.index === false || isPreviewEnvironment() ? NOINDEX_ROBOTS : INDEXABLE_ROBOTS,
  };
}

/**
 * Metadata de uma rota cadastrada no registro. A indexação só é liberada
 * para rotas com status "published"; qualquer outro status gera noindex.
 */
export function buildRouteMetadata(
  path: RoutePath,
  overrides: Partial<Omit<PageMetadataInput, "path" | "index">> = {},
): Metadata {
  const route = getRoute(path);
  return buildPageMetadata({
    title: route.title,
    description: route.description,
    ...overrides,
    path: route.path,
    index: route.status === "published",
    locale: route.locale,
    languages: getRouteLanguages(route),
  });
}

/** The same published equivalents feed HTML alternates and sitemap. */
export function getRouteLanguages(route: RouteDefinition, routes: readonly RouteDefinition[] = getAllRoutes()) {
  if (route.status !== "published") return undefined;
  const versions = getPublishedRoutes(routes).filter(version => version.id === route.id);
  const languages: Record<string, string> = Object.fromEntries(versions.map(version => [version.locale, absoluteUrl(version.path)]));
  const defaultVersion = versions.find(version => version.locale === DEFAULT_LOCALE);
  if (defaultVersion) languages["x-default"] = absoluteUrl(defaultVersion.path);
  return languages;
}

/** Entradas para `app/sitemap.ts`: exclusivamente rotas publicadas. */
export function buildSitemapEntries(routes: readonly RouteDefinition[] = getAllRoutes()): MetadataRoute.Sitemap {
  if (isPreviewEnvironment()) return [];
  return getPublishedRoutes(routes).map((route) => ({
    url: absoluteUrl(route.path),
    alternates: {languages: getRouteLanguages(route, routes)},
    ...(route.lastModified ? { lastModified: route.lastModified } : {}),
  }));
}

/** Configuração para `app/robots.ts`. */
export function buildRobots(options: { disallow?: readonly string[] } = {}): MetadataRoute.Robots {
  if (isPreviewEnvironment()) return {rules: {userAgent: "*", allow: "/", disallow: ["/api/", "/prototype/"]}};
  const disallow = (options.disallow ?? ["/api/", "/prototype/"]).map((p) => {
    const normalized = normalizePath(p);
    return p.endsWith("/") && normalized !== "/" ? `${normalized}/` : normalized;
  });
  return {
    rules: { userAgent: "*", allow: "/", disallow },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}

function resolveImage(image: OpenGraphImage | undefined) {
  return image ? { ...image, url: absoluteUrl(image.url) } : undefined;
}

function buildOpenGraph(input: {
  title: string;
  description: string;
  url: string;
  image?: OpenGraphImage;
  type?: "website" | "article";
  locale?: Locale;
}): NonNullable<Metadata["openGraph"]> {
  const image = resolveImage(input.image);
  return {
    type: input.type ?? "website",
    locale: input.locale === "en" ? "en_US" : siteConfig.locale,
    siteName: siteConfig.name,
    title: input.title,
    description: input.description,
    url: input.url,
    ...(image ? { images: [image] } : {}),
  };
}

function buildTwitter(input: {
  title: string;
  description: string;
  image?: OpenGraphImage;
}): NonNullable<Metadata["twitter"]> {
  const image = resolveImage(input.image);
  return {
    card: image ? "summary_large_image" : "summary",
    title: input.title,
    description: input.description,
    ...(image ? { images: [{ url: image.url, alt: image.alt }] } : {}),
  };
}
