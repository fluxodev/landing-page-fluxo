import Link from "next/link";
import BrandLogo from "@/components/brand/BrandLogo";
import { signature, isVisible } from "@/content";
import { homeFooter } from "@/content/home-sections";
import { CONTACT_ROUTE } from "@/lib/navigation";

export interface FooterProps { variant?: "default" | "home" }
export default function Footer({ variant = "default" }: FooterProps) {
  const links = variant === "home" && process.env.NODE_ENV === "development" ? homeFooter.links : homeFooter.links.slice(0, 1);
  return <footer className={`mineral-footer${variant === "home" ? " mineral-footer--home" : ""}`}>
    {variant === "home" && isVisible(homeFooter.statement.status, process.env.NODE_ENV === "development" ? "preview" : "published") && <p className="flow-footer-statement"><Link href={CONTACT_ROUTE}>{homeFooter.statement.text}<span aria-hidden="true">↗</span></Link></p>}
    <div className="mineral-footer-brand"><Link href="/" aria-label={homeFooter.homeLabel}><BrandLogo surface="light" /></Link>
      {isVisible(signature.status) && <p>{signature.text}</p>}
    </div>
    <nav aria-label={homeFooter.navigationLabel}>{links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}<Link href={CONTACT_ROUTE}>{homeFooter.contactLabel} <span aria-hidden="true">↗</span></Link></nav>
    <small>© {new Date().getFullYear()} {homeFooter.copyright}</small>
  </footer>;
}
