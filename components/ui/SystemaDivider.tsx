import { useId, type CSSProperties } from "react";
import clsx from "clsx";
import { logoFragments } from "@/components/brand/logo-fragments";
import "@/styles/systema-divider.css";

type DividerSurface = "obsidian" | "light" | "paper" | "mineral" | "flow";

export interface SystemaDividerProps {
  surfaceAbove?: DividerSurface;
  surfaceBelow?: DividerSurface;
  flip?: boolean;
  animated?: boolean;
  className?: string;
  variant?: "fold" | "mineral";
}

const DESKTOP_EDGE = "M0 100C87 53 174 34 252 76C321 114 348 150 407 142C472 132 482 54 578 40C648 30 722 52 794 66C894 86 960 53 1030 42C1103 29 1154 61 1210 100C1260 135 1297 140 1347 111C1430 63 1498 43 1600 84";
const MOBILE_EDGE = "M0 66C65 30 107 27 153 58C191 84 210 95 242 80C282 61 312 23 360 31C401 37 427 72 480 54";

/** Broad, asymmetric glass folds echo the rising and falling Systema mark. */
export default function SystemaDivider({
  surfaceAbove = "obsidian",
  surfaceBelow,
  flip = false,
  animated = true,
  className,
  variant = "fold",
}: SystemaDividerProps) {
  const uid = useId().replace(/:/g, "");
  const edgeId = `systema-edge-${uid}`;
  const leftId = `systema-left-${uid}`;
  const rightId = `systema-right-${uid}`;
  const surfaceColor = {
    obsidian: "var(--fluxo-obsidian)",
    light: "var(--background, var(--fluxo-white))",
    paper: "var(--fluxo-surface-paper)",
    mineral: "var(--fluxo-white)",
    flow: "var(--flow-surface, var(--fluxo-obsidian))",
  };
  const surfaceStyle = {
    "--systema-cap": surfaceColor[surfaceAbove],
    "--systema-above": surfaceColor[surfaceAbove],
    "--systema-below": surfaceBelow ? surfaceColor[surfaceBelow] : undefined,
  } as CSSProperties;

  if (variant === "mineral") return <div aria-hidden="true" style={surfaceStyle} className={clsx("systema-divider", "systema-divider--mineral", animated && "systema-divider--animated", flip && "systema-divider--flip", className)}>
    <svg className="systema-divider__mineral-art" viewBox="0 0 1600 320" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={leftId} x1="320" y1="25" x2="730" y2="330" gradientUnits="userSpaceOnUse"><stop stopColor="var(--fluxo-mint)" stopOpacity=".52" /><stop offset=".45" stopColor="var(--fluxo-teal)" stopOpacity=".28" /><stop offset="1" stopColor="var(--fluxo-deep)" stopOpacity=".06" /></linearGradient>
        <linearGradient id={rightId} x1="870" y1="30" x2="1300" y2="320" gradientUnits="userSpaceOnUse"><stop stopColor="var(--fluxo-white)" stopOpacity=".32" /><stop offset=".4" stopColor="var(--fluxo-mint)" stopOpacity=".44" /><stop offset="1" stopColor="var(--fluxo-deep)" stopOpacity=".08" /></linearGradient>
        <linearGradient id={edgeId} x1="0" y1="0" x2="1600" y2="200" gradientUnits="userSpaceOnUse"><stop stopColor="var(--fluxo-teal)" stopOpacity=".12" /><stop offset=".4" stopColor="var(--fluxo-mint)" stopOpacity=".8" /><stop offset=".7" stopColor="var(--fluxo-white)" stopOpacity=".6" /><stop offset="1" stopColor="var(--fluxo-teal)" stopOpacity=".18" /></linearGradient>
      </defs>
      <path d="M0 140 360 220 740 85 1110 168 1600 36V320H0Z" fill="var(--fluxo-obsidian)" />
      <path className="systema-divider__facet" d="m-60 228 520-204 364 101-428 195H-60Z" fill={`url(#${leftId})`} />
      <path className="systema-divider__facet" d="m460 24 364 101-74 118-354 77 428-195Z" fill="var(--fluxo-deep)" fillOpacity=".22" />
      <path className="systema-divider__facet" d="m760 255 398-224 502 92v197H649Z" fill={`url(#${rightId})`} />
      <path d="m-60 228 520-204 364 101-428 195M460 24l290 219M760 255l398-224 502 92" stroke={`url(#${edgeId})`} strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      <g className="systema-divider__mineral-traces" transform="translate(670 118) scale(.68)">
        {logoFragments.map(fragment => <path key={fragment.id} d={fragment.path} stroke="var(--fluxo-mint)" strokeOpacity=".26" strokeWidth="1" vectorEffect="non-scaling-stroke" />)}
      </g>
      <path className="systema-divider__gleam" d="m-60 228 520-204 364 101M760 255l398-224 502 92" pathLength={1} stroke="var(--fluxo-mint)" strokeWidth="1.8" vectorEffect="non-scaling-stroke" />
    </svg>
  </div>;

  return (
    <div
      aria-hidden="true"
      style={surfaceStyle}
      className={clsx(
        "systema-divider",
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
        <path className="systema-divider__gleam" d={MOBILE_EDGE} pathLength={1} stroke="var(--fluxo-white)" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    </div>
  );
}
