import type { ReactNode } from "react";
import "@/styles/device-frames.css";

export interface BrowserFrameProps { tabs: ReactNode; children: ReactNode; label?: string; variant?: "default" | "case"; className?: string }
export function BrowserFrame({ tabs, children, label = "Projetos", variant = "default", className = "" }: BrowserFrameProps) {
  return <div className={`project-browser${variant === "case" ? " project-browser--case" : ""} ${className}`} aria-label={label}>
    <div className="project-browser__bar"><span className="project-browser__dots" aria-hidden="true"><i /><i /><i /></span>{tabs}</div>
    <div className="project-browser__body">{children}</div>
  </div>;
}
