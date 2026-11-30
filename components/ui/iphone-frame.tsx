import type { ReactNode } from "react";
import "@/styles/device-frames.css";

export interface IphoneFrameProps { children: ReactNode; className?: string }
/** A generic HTML screen, independent of project data and desktop screenshots. */
export function IphoneFrame({ children, className = "" }: IphoneFrameProps) {
  return <div className={`iphone-frame ${className}`}><div className="iphone-frame__island" aria-hidden="true" /><div className="iphone-frame__screen">{children}</div><div className="iphone-frame__home" aria-hidden="true" /></div>;
}
