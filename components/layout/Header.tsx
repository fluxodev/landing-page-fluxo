"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Button from "../ui/Button";

const navigation = [
  { label: "Soluções", href: "/#solucoes" },
  { label: "Como trabalhamos", href: "/#processo" },
  { label: "Projeto", href: "/#projeto" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="site-logo" aria-label="Fluxo, início" onClick={() => setMenuOpen(false)}>
          <Image src="/Fluxo-logo-site.png" alt="" width={160} height={40} priority />
        </Link>
        <nav className="desktop-nav" aria-label="Navegação principal">
          {navigation.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
        <div className="desktop-contact">
          <Button href="mailto:contatoagenciafluxo@sejafluxo.com?subject=Projeto%20sob%20medida" variant="arrow">Vamos conversar</Button>
        </div>
        <button type="button" className="menu-toggle" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X aria-hidden="true" size={25} /> : <Menu aria-hidden="true" size={25} />}
        </button>
      </div>
      {menuOpen && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Navegação mobile">
          {navigation.map((item) => <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</Link>)}
          <a href="mailto:contatoagenciafluxo@sejafluxo.com?subject=Projeto%20sob%20medida" onClick={() => setMenuOpen(false)}>Vamos conversar <span aria-hidden="true">↗</span></a>
        </nav>
      )}
    </header>
  );
}
