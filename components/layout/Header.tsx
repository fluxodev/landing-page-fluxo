import Link from "next/link";
import BrandLogo from "@/components/brand/BrandLogo";
import Button from "@/components/ui/Button";
import {CONTACT_ROUTE, primaryNavigation} from "@/lib/navigation";
import HeaderSurfaceObserver from "./HeaderSurfaceObserver";
import MobileNavigation from "./MobileNavigation";

/** Shared persistent Header: fixed overlay on homepage, sticky flow on inner routes. */
export default function Header({placement = "flow", activePath}: {placement?: "flow" | "overlay"; activePath?: string}) {
  const initialSurface = placement === "overlay" ? "dark" : "light";
  return <header className={`mineral-header mineral-header--${placement}`} data-surface={initialSurface} data-scrolled="false">
    <HeaderSurfaceObserver />
    <Link className="mineral-logo-link" href="/" aria-label="FLUXO — início"><BrandLogo surface={initialSurface} adaptive priority/></Link>
    <div className="mineral-header-links">
      <nav className="mineral-desktop-navigation" aria-label="Navegação principal">
        {primaryNavigation.map(item => <Link key={item.href} href={item.href} aria-current={activePath === item.href ? "page" : undefined}>{item.label}</Link>)}
      </nav>
      <Button href={CONTACT_ROUTE} variant="arrow" tone="mineral">Contato</Button>
      <MobileNavigation activePath={activePath}/>
    </div>
  </header>;
}
