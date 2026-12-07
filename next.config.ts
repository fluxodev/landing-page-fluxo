import { isPreviewEnvironment } from "./lib/seo/environment";
import { getActiveRedirects } from "./lib/seo/routes";
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  async headers() { return [{source:"/:path*",headers:[
    {key:"X-Content-Type-Options",value:"nosniff"},
    {key:"X-Frame-Options",value:"DENY"},
    {key:"Referrer-Policy",value:"no-referrer"},
    {key:"Permissions-Policy",value:"camera=(), microphone=(), geolocation=()"},
    ...(isPreviewEnvironment()?[{key:"X-Robots-Tag",value:"noindex, nofollow"}]:[]),
  ]}]; },
  async redirects() { return getActiveRedirects(); },
  experimental: { globalNotFound: true },
  turbopack: { root: process.cwd() },
  images: {
    remotePatterns: [],
  },
};

export default createNextIntlPlugin("./i18n/request.ts")(nextConfig);
