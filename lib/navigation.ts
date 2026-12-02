/** Live destinations only; planned SEO routes remain disabled until publication. */
export const CONTACT_ROUTE = "/#contato";
/** Public primary navigation. */
export function getPrimaryNavigation(environment?: string) {
  void environment;
  const links = [{label: "Início", href: "/#inicio"}];
  links.push({label: "Cases", href: "/cases"});
  return links;
}
export const primaryNavigation = getPrimaryNavigation(process.env.NODE_ENV);
