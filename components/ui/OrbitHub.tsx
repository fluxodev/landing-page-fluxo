import type { ReactNode } from "react";
import { wheel } from "@/components/motion/tool-wheel-geometry";

/** Static native SVG fallback; the enhanced renderer uses the original Canvas painter. */
export default function OrbitHub({ children }: { children: ReactNode }) {
  const hub = wheel.hubCy + wheel.geometryOffset;
  const focus = wheel.focusCy + wheel.geometryOffset;
  return <>
    <svg className="mineral-orbit__fallback" viewBox={`0 0 ${wheel.width} ${wheel.height}`} fill="none" aria-hidden="true">
      <circle cx={wheel.cx} cy={wheel.ringCy+wheel.geometryOffset} r={wheel.radius} />
      <path d={`M ${wheel.cx} ${hub+wheel.haloRadius} V ${focus-wheel.haloRadius}`} />
      <circle className="mineral-orbit__fallback-halo" cx={wheel.cx} cy={hub} r={wheel.haloRadius} />
      <circle className="mineral-orbit__fallback-halo" cx={wheel.cx} cy={focus} r={wheel.haloRadius} />
    </svg>
    <div className="mineral-orbit__hub">{children}</div>
  </>;
}
