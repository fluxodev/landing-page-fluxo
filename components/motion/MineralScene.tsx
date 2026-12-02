"use client";
import { useEffect, useId, useLayoutEffect, useRef, type CSSProperties } from "react";
import type { MotionValue } from "framer-motion";
import { assembly, fragments, fragmentPose, poseTransform, systemaMaterials, type AssemblyLayout } from "./systema-assembly";

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
const materialList = Object.values(systemaMaterials);

export interface MineralSceneProps { progress?: MotionValue<number>; layout: AssemblyLayout | null; active: boolean; reduced: boolean }
/** The same five SVG faces remain visible from fragmentation through connection.
 * No image swap, layout per frame, canvas, filter pipeline or full motion features.
 */
export default function MineralScene({progress,layout,active,reduced}:MineralSceneProps) {
  const host=useRef<HTMLDivElement>(null);
  const prefix=useId().replaceAll(":","");
  const enhanced=Boolean(layout?.fits && !reduced && progress);
  const currentProgress=layout ? (enhanced && progress ? progress.get() : 1) : 0;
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
    write(progress ? progress.get() : 1);
    if(!enhanced || !progress) return;
    return progress.on("change",write);
  },[progress,layout,active,reduced,enhanced]);

  const paint=(name:string)=>`url(#${prefix}-${name})`;
  return <div ref={host} className="systema-art" data-layout={Boolean(layout)} data-enhanced={enhanced} data-progress={String(currentProgress)} data-ambient={String(enhanced && active && currentProgress<=.0001)} style={layout?{"--assembly-float-weight":String(floatWeight)} as CSSProperties:undefined} aria-hidden="true">
    <svg viewBox={layout?`0 0 ${layout.width} ${layout.height}`:`0 0 ${assembly.width} ${assembly.height}`} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        {materialList.map(mat => (
          <linearGradient key={mat.id} id={`${prefix}-${mat.id}`} x1={mat.x1} y1={mat.y1} x2={mat.x2} y2={mat.y2} gradientUnits="userSpaceOnUse">
            {mat.stops.map(stop => (
              <stop key={stop.offset} offset={stop.offset === 0 ? undefined : "1"} stopColor={stop.token} stopOpacity={stop.opacity === 1 ? undefined : String(stop.opacity)} />
            ))}
          </linearGradient>
        ))}
      </defs>
      {fragments.map(fragment=><g key={fragment.id} data-systema-part={fragment.id} transform={layout?poseTransform(fragmentPose(fragment,currentProgress,layout),fragment.pivot):undefined}>
        <g className="systema-float" style={{"--float-x":`${fragment.float.x}px`,"--float-y":`${fragment.float.y}px`,"--float-rotate":`${fragment.float.rotate}deg`,"--float-duration":`${fragment.float.duration}s`,"--float-delay":`${fragment.float.delay}s`,transformOrigin:`${fragment.pivot.x}px ${fragment.pivot.y}px`} as CSSProperties}>
          <path d={fragment.path} fill={paint(fragment.material)} stroke={paint("edge")} strokeWidth=".55" strokeLinejoin="round" />
        </g>
      </g>)}
    </svg>
  </div>;
}
