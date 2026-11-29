import Link from "next/link";
import BrandLogo from "@/components/brand/BrandLogo";
import Button from "@/components/ui/Button";
import {CONTACT_ROUTE, primaryNavigation} from "@/lib/navigation";
import MobileNavigation from "./MobileNavigation";

/** Shared Header: overlay for the homepage, normal flow for existing pages. */
export default function Header({placement = "flow"}: {placement?: "flow" | "overlay"}) {
  return <header className={`mineral-header mineral-header--${placement}`}>
    <Link className="mineral-logo-link" href="/" aria-label="FLUXO — início"><BrandLogo priority/></Link>
    <div className="mineral-header-links">
      <nav className="mineral-desktop-navigation" aria-label="Navegação principal">
        {primaryNavigation.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}
      </nav>
      <Button href={CONTACT_ROUTE} variant="arrow" tone="mineral">Contato</Button>
      <MobileNavigation/>
    </div>
  </header>;
}
