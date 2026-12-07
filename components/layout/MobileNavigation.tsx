"use client";
import {useEffect, useId, useRef, useState} from "react";
import Link from "next/link";
import {Menu, X} from "lucide-react";
import type { getUiMessages } from "@/content/localization";

/** Disclosure island; Header, logo and desktop links remain server rendered. */
export default function MobileNavigation({activePath, links, contactHref, copy}: {activePath?: string; links: {label: string; href: string}[]; contactHref: string; copy: ReturnType<typeof getUiMessages>["navigation"]}) {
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
      aria-expanded={open} aria-controls={id} aria-label={open ? copy.close : copy.open}
      onClick={() => setOpen(value => !value)}>
      {open ? <X size={21} aria-hidden="true"/> : <Menu size={21} aria-hidden="true"/>}
    </button>
    {open && <nav id={id} className="mineral-mobile-panel" aria-label={copy.mobile}>
      {links.map(item => <Link prefetch={false} key={item.href} href={item.href} aria-current={activePath === item.href ? "page" : undefined} onClick={() => setOpen(false)}>{item.label}</Link>)}
      <Link prefetch={false} href={contactHref} onClick={() => setOpen(false)}>{copy.contact} <span aria-hidden="true">↗</span></Link>
    </nav>}
  </div>;
}
