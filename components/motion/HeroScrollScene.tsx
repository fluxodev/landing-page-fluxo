"use client";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useMotionValue, useScroll, useTransform } from "framer-motion";
import { useMotionActivity } from "./useMotionActivity";
import MineralScene from "./MineralScene";
import { assembly, assemblyDistance, assemblyProgress, createAssemblyLayout, type AssemblyLayout } from "./systema-assembly";
import "@/styles/systema-assembly.css";

/** Hero-specific sticky stage. The horizontal solutions scroller has a different
 * navigation contract; no shared file is changed or generic scroller duplicated.
 */
export default function HeroScrollScene({children}:{children:ReactNode}) {
  const track=useRef<HTMLDivElement>(null),stage=useRef<HTMLDivElement>(null);
  const {active,reduced}=useMotionActivity(track);
  const [measurement,setMeasurement]=useState<Pick<AssemblyLayout,"width"|"height"|"contentTop"|"contentBottom"|"headerBottom"> & { nativeSticky: boolean } | null>(null);
  // Keep only measurements in state. Choreography changes remain reviewable via
  // Fast Refresh instead of retaining an earlier computed art layout.
  const measuredLayout=measurement ? createAssemblyLayout(measurement.width,measurement.height,measurement.contentTop,measurement.contentBottom,measurement.headerBottom) : null;
  const layout=measurement && measuredLayout ? {...measuredLayout,fits:measuredLayout.fits && measurement.nativeSticky} : null;
  const {scrollY}=useScroll();
  const origin=useMotionValue(0),distance=useMotionValue(1);
  const progress=useTransform(()=>assemblyProgress(scrollY.get(),origin.get(),distance.get()));
  useEffect(()=>{
    const node=stage.current;
    if(!node) return;
    let frame=0,disposed=false;
    const measure=()=>{
      if(disposed) return;
      const box=node.getBoundingClientRect();
      const rail=track.current;
      if(rail) {
        origin.set(rail.getBoundingClientRect().top+window.scrollY);
        // Measure actual native travel, including svh/dynamic toolbar differences.
        // Observing the rail also refreshes progress after CSS/HMR changes height.
        distance.set(assemblyDistance(rail.offsetHeight,node.offsetHeight,window.innerHeight));
      }
      const heading=node.querySelector("h1")?.getBoundingClientRect();
      const cta=node.querySelector(".mineral-hero-copy > a")?.getBoundingClientRect();
      const header=document.querySelector(".mineral-header");
      const headerBottom=(header?.getBoundingClientRect().height??86)+(parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--fluxo-header-top"))||28);
      const next={width:box.width,height:box.height,contentTop:(heading?.top??box.height*.3)-box.top,contentBottom:(cta?.bottom??box.height*.6)-box.top,headerBottom,nativeSticky:window.matchMedia("(scripting: enabled)").matches && CSS.supports("position","sticky")};
      setMeasurement(current=>JSON.stringify(current)===JSON.stringify(next)?current:next);
    };
    const schedule=()=>{if(disposed)return;cancelAnimationFrame(frame);frame=requestAnimationFrame(measure);};
    const observer=new ResizeObserver(schedule);
    observer.observe(node);
    if(track.current) observer.observe(track.current);
    const copy=node.querySelector(".mineral-hero-copy");if(copy) observer.observe(copy);
    window.addEventListener("resize",schedule);
    document.fonts.ready.then(schedule);
    measure();
    return ()=>{disposed=true;observer.disconnect();window.removeEventListener("resize",schedule);cancelAnimationFrame(frame);};
  },[origin,distance]);
  return <div ref={track} className="systema-scroll" data-fits={layout?.fits??true} data-reduced={Boolean(layout && reduced)} data-active={active}
    style={{"--assembly-desktop-travel":`${assembly.desktopTravelVh}svh`,"--assembly-compact-travel":`${assembly.compactTravelVh}svh`} as CSSProperties}>
    <div ref={stage} className="systema-stage">
      <div className="mineral-hero-light" aria-hidden="true" />
      {children}
      <MineralScene progress={progress} layout={layout} active={active} reduced={reduced} />
    </div>
    <noscript><style>{`.systema-scroll{height:auto!important}.systema-stage{position:relative!important}`}</style></noscript>
  </div>;
}
