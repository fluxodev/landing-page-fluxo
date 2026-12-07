import Image from "next/image";
import type { ProjectShowcase } from "@/content/types";

export function ProjectLogo({
  logo,
  brandId,
  size = "card",
  decorative = false,
}: {
  logo: NonNullable<ProjectShowcase["logo"]>;
  brandId?: string;
  size?: "tab" | "card";
  decorative?: boolean;
}) {
  const isSvg = logo.src.endsWith(".svg");
  const dimension = size === "tab" ? 22 : 34;
  return (
    <span className={`project-brand project-brand--${size}`} data-brand={brandId}>
      <Image
        src={logo.src}
        width={dimension}
        height={dimension}
        alt={decorative ? "" : logo.alt}
        unoptimized={isSvg}
        className="project-logo"
      />
    </span>
  );
}
