/**
 * Ponto de entrada público da infraestrutura de SEO/AEO/GEO.
 * O componente `JsonLd` é importado separadamente de "@/lib/seo/JsonLd".
 */
export { siteConfig, type SiteConfig, type OpenGraphImage, type ContactPointConfig } from "./config";
export { absoluteUrl, canonicalUrl, normalizePath } from "./url";
export {
  routeRegistry,
  legacyRedirects,
  getAllRoutes,
  findRoute,
  getRoute,
  isRoutePublished,
  getPublishedRoutes,
  getChildRoutes,
  getBreadcrumbTrail,
  getActiveRedirects,
  validateRouteRegistry,
  type RouteStatus,
  type RouteDefinition,
  type RoutePath,
  type PageSchemaType,
  type LegacyRedirect,
  type BreadcrumbItem,
} from "./routes";
export {
  INDEXABLE_ROBOTS,
  NOINDEX_ROBOTS,
  buildDefaultMetadata,
  buildPageMetadata,
  buildRouteMetadata,
  buildSitemapEntries,
  buildRobots,
  type PageMetadataInput,
} from "./metadata";
export {
  ORGANIZATION_ID,
  WEBSITE_ID,
  jsonLdIds,
  buildOrganizationSchema,
  buildWebSiteSchema,
  buildWebPageSchema,
  buildServiceSchema,
  buildBreadcrumbListSchema,
  buildFaqPageSchema,
  buildItemListSchema,
  buildJsonLdGraph,
  buildRouteJsonLd,
  serializeJsonLd,
  type JsonLdNode,
  type JsonLdGraph,
  type FaqItem,
} from "./json-ld";
