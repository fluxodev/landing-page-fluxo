/** Local production builds can be inspected; development and hosting previews stay noindex. */
export function isPreviewEnvironment() {
  return process.env.NODE_ENV === "development" || process.env.VERCEL_ENV === "preview" || process.env.FLUXO_PREVIEW === "true";
}
