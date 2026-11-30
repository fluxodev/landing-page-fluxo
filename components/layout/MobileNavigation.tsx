"use client";
import {useEffect, useId, useRef, useState} from "react";
import Link from "next/link";
import {Menu, X} from "lucide-react";
import {CONTACT_ROUTE, primaryNavigation} from "@/lib/navigation";

/** Disclosure island; Header, logo and desktop links remain server rendered. */
export default function MobileNavigation({activePath}: {activePath?: string}) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); button.current?.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return <div className="mineral-mobile-navigation">
    <button ref={button} className="mineral-menu-toggle" type="button"
      aria-expanded={open} aria-controls={id} aria-label={open ? "Fechar menu" : "Abrir menu"}
      onClick={() => setOpen(value => !value)}>
      {open ? <X size={21} aria-hidden="true"/> : <Menu size={21} aria-hidden="true"/>}
    </button>
    {open && <nav id={id} className="mineral-mobile-panel" aria-label="Navegação mobile">
      {primaryNavigation.map(item => <Link key={item.href} href={item.href} aria-current={activePath === item.href ? "page" : undefined} onClick={() => setOpen(false)}>{item.label}</Link>)}
      <Link href={CONTACT_ROUTE} onClick={() => setOpen(false)}>Contato <span aria-hidden="true">↗</span></Link>
    </nav>}
  </div>;
}
