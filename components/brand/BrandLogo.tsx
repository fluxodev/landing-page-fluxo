import type { Locale } from "@/i18n/locales";
import Image from "next/image";
const assets = {
  dark: "/brand/09-Logo-horizontal-fundos-escuros.png",
  light: "/brand/02-Logo-horizontal-colorida.png",
} as const;
/** Official, unmodified graphic signature. No typed replacement or colour filters. */
export default function BrandLogo({
  surface = "dark",
  locale = "pt-BR",
  priority = false,
  variant = "signature",
  adaptive = false,
}: {
  surface?: keyof typeof assets;
  locale?: Locale;
  priority?: boolean;
  variant?: "signature" | "symbol";
  adaptive?: boolean;
}) {
  if (variant === "symbol") return <Image className="mineral-brand-symbol" src="/brand/01-Simbolo-colorido.png" alt={locale === "en" ? "FLUXO — Systema symbol" : "FLUXO — símbolo Systema"} width={428} height={300} sizes="120px" />;
  if (adaptive) {
    return (
      <span className="mineral-brand-adaptive">
        <Image className="mineral-brand mineral-brand--on-dark" src={assets.dark} alt="FLUXO" width={786} height={233} sizes="158px" priority={priority} />
        <Image className="mineral-brand mineral-brand--on-light" src={assets.light} alt="" aria-hidden="true" width={786} height={233} sizes="158px" priority={priority} />
      </span>
    );
  }
  return <Image className="mineral-brand" src={assets[surface]} alt="FLUXO"
    width={786} height={233} sizes="158px" priority={priority}/>;
}
