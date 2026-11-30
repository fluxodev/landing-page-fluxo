"use client";

import { useEffect, useRef } from "react";
import type { MotionValue } from "framer-motion";
import "@/styles/scroll-connection.css";

export interface ScrollConnectionLineProps {
  progress: MotionValue<number>;
  path: string;
  width: number;
  height: number;
  className?: string;
  staticMode?: boolean;
  hidePointWhenIdle?: boolean;
}

/** Shared luminous track and leading orb driven by a normalized MotionValue (0..1). */
export default function ScrollConnectionLine({
  progress,
  path,
  width,
  height,
  className = "",
  staticMode = false,
  hidePointWhenIdle = false,
}: ScrollConnectionLineProps) {
  const fill = useRef<SVGPathElement>(null);
  const point = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (staticMode) return;
    const update = (rawValue: number) => {
      const value = Math.min(1, Math.max(0, rawValue));
      const idle = hidePointWhenIdle && value <= 0.001;
      if (fill.current) {
        fill.current.style.strokeDashoffset = String(1 - value);
        if (hidePointWhenIdle) fill.current.style.opacity = idle ? "0" : "1";
      }
      if (point.current) {
        point.current.style.offsetDistance = `${value * 100}%`;
        if (hidePointWhenIdle) point.current.style.opacity = idle ? "0" : "1";
      }
    };
    update(progress.get());
    return progress.on("change", update);
  }, [progress, path, staticMode, hidePointWhenIdle]);

  return (
    <div className={`scroll-connection${className ? ` ${className}` : ""}`} aria-hidden="true">
      <svg focusable="false" width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <path
          className={`scroll-connection__base${staticMode ? " scroll-connection__base--static" : ""}`}
          d={path}
        />
        {!staticMode && (
          <path
            ref={fill}
            className="scroll-connection__fill"
            d={path}
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset="1"
            style={hidePointWhenIdle ? { opacity: 0 } : undefined}
          />
        )}
      </svg>
      {!staticMode && (
        <span
          ref={point}
          className="scroll-connection__point"
          style={{
            offsetPath: `path('${path}')`,
            ...(hidePointWhenIdle ? { opacity: 0 } : {}),
          }}
        />
      )}
    </div>
  );
}
