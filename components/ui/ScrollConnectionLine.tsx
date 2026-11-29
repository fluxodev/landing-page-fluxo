"use client";

import { useEffect, useRef } from "react";
import type { MotionValue } from "framer-motion";

export interface ScrollConnectionLineProps { progress: MotionValue<number>; path: string; width: number; height: number }

/** The track and light share the carousel's single normalized progress value. */
export default function ScrollConnectionLine({ progress, path, width, height }: ScrollConnectionLineProps) {
  const fill = useRef<SVGPathElement>(null);
  const point = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const update = (value: number) => {
      if (fill.current) fill.current.style.strokeDashoffset = String(1 - value);
      if (point.current) point.current.style.offsetDistance = `${value * 100}%`;
    };
    update(progress.get());
    return progress.on("change", update);
  }, [progress, path]);
  return <div className="scroll-connection" aria-hidden="true">
    <svg focusable="false" width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
    <path className="scroll-connection__base" d={path} />
    <path ref={fill} className="scroll-connection__fill" d={path} pathLength={1} strokeDasharray="1" strokeDashoffset="1" />
    </svg>
    <span ref={point} className="scroll-connection__point" style={{ offsetPath: `path('${path}')` }} />
  </div>;
}
