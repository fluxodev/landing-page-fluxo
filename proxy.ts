import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";
import { DEFAULT_LOCALE } from "./i18n/locales";
import { findRoute } from "./lib/seo/routes";

const handleLocale = createMiddleware(routing);
export default function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname.replace(/\/$/, "") || "/";
  const unprefixed = path === `/${DEFAULT_LOCALE}` ? "/" : path.startsWith(`/${DEFAULT_LOCALE}/`) ? path.slice(DEFAULT_LOCALE.length + 1) : path;
  // Do not let localized-pathname normalization activate legacy migrations or aliases.
  const route = findRoute(path) ?? (unprefixed !== path ? findRoute(unprefixed) : undefined);
  if (!route || route.status === "planned") {
    // Resolve the generated global 404 directly, avoiding an invalid SSG locale
    // lookup (which logs NoFallbackError in Next 16.1.5).
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-fluxo-locale", path === "/en" || path.startsWith("/en/") ? "en" : "pt-BR");
    return NextResponse.rewrite(new URL("/_not-found", request.url), {request: {headers: requestHeaders}});
  }
  return handleLocale(request);
}
export const config = {
  matcher: ["/((?!api(?:/|$)|og(?:/|$)|_next(?:/|$)|_vercel(?:/|$)|.*\\..*).*)"],
};
