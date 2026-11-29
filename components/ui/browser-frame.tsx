import type { ReactNode } from "react";
import "@/styles/device-frames.css";

export interface BrowserFrameProps { tabs: ReactNode; children: ReactNode; label?: string }
export function BrowserFrame({ tabs, children, label = "Projetos" }: BrowserFrameProps) {
  return <div className="project-browser" aria-label={label}>
    <div className="project-browser__bar"><span className="project-browser__dots" aria-hidden="true"><i /><i /><i /></span>{tabs}</div>
    <div className="project-browser__body">{children}</div>
  </div>;
}
