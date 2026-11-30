/** Live destinations only; planned SEO routes remain disabled until publication. */
export const CONTACT_ROUTE = "/#contato";
/** Cases is a development preview until its publication gate is approved. */
export function getPrimaryNavigation(environment: string | undefined) {
  const links = [{label: "Início", href: "/#inicio"}];
  if (environment === "development") links.push({label: "Cases", href: "/cases"});
  return links;
}
export const primaryNavigation = getPrimaryNavigation(process.env.NODE_ENV);
