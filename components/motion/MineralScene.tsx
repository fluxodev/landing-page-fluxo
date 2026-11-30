"use client";
import { useEffect, useId, useLayoutEffect, useRef, type CSSProperties } from "react";
import type { MotionValue } from "framer-motion";
import { assembly, fragments, fragmentPose, poseTransform, type AssemblyLayout } from "./systema-assembly";

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface MineralSceneProps { progress: MotionValue<number>; layout: AssemblyLayout | null; active: boolean; reduced: boolean }
/** The same five SVG faces remain visible from fragmentation through connection.
 * No image swap, layout per frame, canvas, filter pipeline or full motion features.
 */
export default function MineralScene({progress,layout,active,reduced}:MineralSceneProps) {
  const host=useRef<HTMLDivElement>(null);
  const prefix=useId().replaceAll(":","");
  const enhanced=Boolean(layout?.fits && !reduced);
  const currentProgress=layout ? (enhanced ? progress.get() : 1) : 0;
  const floatWeight=enhanced ? Math.max(0,1-currentProgress/assembly.floatFadeEnd) : 0;

  useIsomorphicLayoutEffect(()=>{
    const node=host.current;
    if(!node || !layout) return;
    const faces=Array.from(node.querySelectorAll<SVGGElement>("[data-systema-part]"));
    const write=(value:number)=>{
      const p=enhanced?value:1;
      faces.forEach((face,index)=>face.setAttribute("transform",poseTransform(fragmentPose(fragments[index],p,layout),fragments[index].pivot)));
      node.dataset.progress=String(p);
      node.dataset.ambient=String(enhanced && active && p<=.0001);
      node.style.setProperty("--assembly-float-weight",String(enhanced?Math.max(0,1-p/assembly.floatFadeEnd):0));
    };
    write(progress.get());
    if(!enhanced) return;
    return progress.on("change",write);
  },[progress,layout,active,reduced,enhanced]);

  const paint=(name:string)=>`url(#${prefix}-${name})`;
  return <div ref={host} className="systema-art" data-layout={Boolean(layout)} data-enhanced={enhanced} data-progress={String(currentProgress)} data-ambient={String(enhanced && active && currentProgress<=.0001)} style={layout?{"--assembly-float-weight":String(floatWeight)} as CSSProperties:undefined} aria-hidden="true">
    <svg viewBox={layout?`0 0 ${layout.width} ${layout.height}`:`0 0 ${assembly.width} ${assembly.height}`} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`${prefix}-upper`} x1="205" y1="45" x2="365" y2="135" gradientUnits="userSpaceOnUse"><stop stopColor="var(--fluxo-white)" stopOpacity=".82"/><stop offset="1" stopColor="var(--fluxo-silver)" stopOpacity=".58"/></linearGradient>
        <linearGradient id={`${prefix}-ramp`} x1="65" y1="145" x2="165" y2="176" gradientUnits="userSpaceOnUse"><stop stopColor="var(--fluxo-deep)"/><stop offset="1" stopColor="var(--fluxo-teal)" stopOpacity=".85"/></linearGradient>
        <linearGradient id={`${prefix}-spine`} x1="60" y1="177" x2="106" y2="277" gradientUnits="userSpaceOnUse"><stop stopColor="var(--fluxo-obsidian)"/><stop offset="1" stopColor="var(--fluxo-deep)"/></linearGradient>
        <linearGradient id={`${prefix}-fold`} x1="174" y1="100" x2="222" y2="202" gradientUnits="userSpaceOnUse"><stop stopColor="var(--fluxo-teal)" stopOpacity=".93"/><stop offset="1" stopColor="var(--fluxo-mint)" stopOpacity=".98"/></linearGradient>
        <linearGradient id={`${prefix}-crossbar`} x1="184" y1="199" x2="349" y2="218" gradientUnits="userSpaceOnUse"><stop stopColor="var(--fluxo-teal)" stopOpacity=".75"/><stop offset="1" stopColor="var(--fluxo-white)" stopOpacity=".78"/></linearGradient>
        <linearGradient id={`${prefix}-edge`} x1="170" y1="60" x2="270" y2="264" gradientUnits="userSpaceOnUse"><stop stopColor="var(--fluxo-white)" stopOpacity=".38"/><stop offset="1" stopColor="var(--fluxo-mint)" stopOpacity=".1"/></linearGradient>
      </defs>
      {fragments.map(fragment=><g key={fragment.id} data-systema-part={fragment.id} transform={layout?poseTransform(fragmentPose(fragment,currentProgress,layout),fragment.pivot):undefined}>
        <g className="systema-float" style={{"--float-x":`${fragment.float.x}px`,"--float-y":`${fragment.float.y}px`,"--float-rotate":`${fragment.float.rotate}deg`,"--float-duration":`${fragment.float.duration}s`,"--float-delay":`${fragment.float.delay}s`,transformOrigin:`${fragment.pivot.x}px ${fragment.pivot.y}px`} as CSSProperties}>
          <path d={fragment.path} fill={paint(fragment.material)} stroke={paint("edge")} strokeWidth=".55" strokeLinejoin="round" />
        </g>
      </g>)}
    </svg>
  </div>;
}
