import Image from "next/image";
const assets = {
  dark: "/brand/09-Logo-horizontal-fundos-escuros.png",
  light: "/brand/02-Logo-horizontal-colorida.png",
} as const;
/** Official, unmodified graphic signature. No typed replacement or colour filters. */
export default function BrandLogo({surface = "dark", priority = false, variant = "signature"}: {
  surface?: keyof typeof assets;
  priority?: boolean;
  variant?: "signature" | "symbol";
}) {
  if (variant === "symbol") return <Image className="mineral-brand-symbol" src="/brand/01-Simbolo-colorido.png" alt="FLUXO — símbolo Systema" width={428} height={300} sizes="120px" />;
  return <Image className="mineral-brand" src={assets[surface]} alt="FLUXO"
    width={786} height={233} sizes="158px" priority={priority}/>;
}
