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
export function buildDefaultMetadata(): Metadata {
  const image = siteConfig.defaultOgImage;
  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: siteConfig.defaultTitle,
      template: `%s | ${siteConfig.name}`,
    },
    description: siteConfig.defaultDescription,
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name, url: absoluteUrl("/") }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    openGraph: buildOpenGraph({
      title: siteConfig.defaultTitle,
      description: siteConfig.defaultDescription,
      url: absoluteUrl("/"),
      image,
    }),
    twitter: buildTwitter({
      title: siteConfig.defaultTitle,
      description: siteConfig.defaultDescription,
      image,
    }),
    robots: INDEXABLE_ROBOTS,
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
    alternates: { canonical: url },
    openGraph: buildOpenGraph({
      title: input.title,
      description: input.description,
      url,
      image,
      type: input.openGraphType,
    }),
    twitter: buildTwitter({ title: input.title, description: input.description, image }),
    robots: input.index === false ? NOINDEX_ROBOTS : INDEXABLE_ROBOTS,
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
  });
}

/** Entradas para `app/sitemap.ts`: exclusivamente rotas publicadas. */
export function buildSitemapEntries(routes: readonly RouteDefinition[] = getAllRoutes()): MetadataRoute.Sitemap {
  return getPublishedRoutes(routes).map((route) => ({
    url: absoluteUrl(route.path),
    ...(route.lastModified ? { lastModified: route.lastModified } : {}),
  }));
}

/** Configuração para `app/robots.ts`. */
export function buildRobots(options: { disallow?: readonly string[] } = {}): MetadataRoute.Robots {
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
}): NonNullable<Metadata["openGraph"]> {
  const image = resolveImage(input.image);
  return {
    type: input.type ?? "website",
    locale: siteConfig.locale,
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
