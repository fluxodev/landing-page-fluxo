import { useId } from "react";
import clsx from "clsx";
import "@/styles/systema-divider.css";

export interface SystemaDividerProps {
  surfaceAbove?: "obsidian" | "light";
  flip?: boolean;
  animated?: boolean;
  className?: string;
}

const DESKTOP_EDGE = "M0 100C87 53 174 34 252 76C321 114 348 150 407 142C472 132 482 54 578 40C648 30 722 52 794 66C894 86 960 53 1030 42C1103 29 1154 61 1210 100C1260 135 1297 140 1347 111C1430 63 1498 43 1600 84";
const MOBILE_EDGE = "M0 66C65 30 107 27 153 58C191 84 210 95 242 80C282 61 312 23 360 31C401 37 427 72 480 54";

/** Broad, asymmetric glass folds echo the rising and falling Systema mark. */
export default function SystemaDivider({
  surfaceAbove = "obsidian",
  flip = false,
  animated = true,
  className,
}: SystemaDividerProps) {
  const uid = useId().replace(/:/g, "");
  const edgeId = `systema-edge-${uid}`;
  const leftId = `systema-left-${uid}`;
  const rightId = `systema-right-${uid}`;

  return (
    <div
      aria-hidden="true"
      className={clsx(
        "systema-divider",
        surfaceAbove === "light" && "systema-divider--light",
        flip && "systema-divider--flip",
        animated && "systema-divider--animated",
        className,
      )}
    >
      <svg className="systema-divider__svg systema-divider__svg--desktop" viewBox="0 0 1600 170" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={edgeId} x1="0" y1="0" x2="1600" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--fluxo-teal)" stopOpacity="0.3" />
            <stop offset="0.22" stopColor="var(--fluxo-mint)" stopOpacity="0.88" />
            <stop offset="0.5" stopColor="var(--fluxo-white)" stopOpacity="0.4" />
            <stop offset="0.78" stopColor="var(--fluxo-mint)" stopOpacity="0.9" />
            <stop offset="1" stopColor="var(--fluxo-teal)" stopOpacity="0.34" />
          </linearGradient>
          <linearGradient id={leftId} x1="210" y1="30" x2="520" y2="170" gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--fluxo-mint)" stopOpacity="0.03" />
            <stop offset="0.53" stopColor="var(--fluxo-teal)" stopOpacity="0.34" />
            <stop offset="1" stopColor="var(--fluxo-deep)" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id={rightId} x1="1110" y1="30" x2="1510" y2="170" gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--fluxo-mint)" stopOpacity="0.04" />
            <stop offset="0.55" stopColor="var(--fluxo-teal)" stopOpacity="0.31" />
            <stop offset="1" stopColor="var(--fluxo-deep)" stopOpacity="0.08" />
          </linearGradient>
        </defs>
        <path className="systema-divider__cap" d={`${DESKTOP_EDGE}L1600 0H0Z`} />
        <path className="systema-divider__facet" d="M0 100C87 53 174 34 252 76C321 114 348 150 407 142C472 132 482 54 578 40C495 83 478 165 411 170H0Z" fill={`url(#${leftId})`} />
        <path className="systema-divider__facet" d="M1030 42C1103 29 1154 61 1210 100C1260 135 1297 140 1347 111C1430 63 1498 43 1600 84V170H1338C1295 167 1257 150 1190 104C1132 64 1080 51 1030 42Z" fill={`url(#${rightId})`} />
        <path d="M0 109C90 62 177 44 252 84C322 122 349 158 409 150C474 140 487 63 580 48C650 38 723 60 794 74C894 94 960 61 1031 50C1103 37 1154 69 1210 108C1260 143 1297 148 1347 119C1430 71 1498 51 1600 92" stroke="var(--fluxo-silver)" strokeOpacity="0.24" strokeWidth="1.4" />
        <path d={DESKTOP_EDGE} stroke={`url(#${edgeId})`} strokeWidth="2" />
        <path className="systema-divider__gleam" d={DESKTOP_EDGE} pathLength={1} stroke="var(--fluxo-white)" strokeWidth="2.4" strokeLinecap="round" />
      </svg>

      <svg className="systema-divider__svg systema-divider__svg--mobile" viewBox="0 0 480 102" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path className="systema-divider__cap" d={`${MOBILE_EDGE}L480 0H0Z`} />
        <path className="systema-divider__facet" d="M0 66C65 30 107 27 153 58C191 84 210 95 242 80C197 110 175 104 139 80C85 46 51 63 0 91Z" fill="var(--fluxo-teal)" fillOpacity="0.22" />
        <path className="systema-divider__facet" d="M242 80C282 61 312 23 360 31C401 37 427 72 480 54V91C425 104 397 68 355 60C313 52 284 77 242 80Z" fill="var(--fluxo-mint)" fillOpacity="0.16" />
        <path d={MOBILE_EDGE} stroke="var(--fluxo-mint)" strokeOpacity="0.78" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
