import Link from "next/link";
import type { FooterNavLink } from "@/content/home-sections";

export interface MineralGlassFloorProps {
  year: number;
  brandName: string;
  rightsText: string;
  legalNavigationLabel: string;
  links: readonly FooterNavLink[];
}

/** Final legal information beneath the footer content. */
export default function MineralGlassFloor({
  year,
  brandName,
  rightsText,
  legalNavigationLabel,
  links,
}: MineralGlassFloorProps) {
  return (
    <div className="mineral-floor">
      <div className="mineral-floor__bar">
        <p className="mineral-floor__copyright">
          © {year} <strong>{brandName}</strong>. {rightsText}
        </p>

        {links.length > 0 && (
          <nav aria-label={legalNavigationLabel} className="mineral-floor__links">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="mineral-floor__link">
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
}
