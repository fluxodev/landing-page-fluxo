"use client";
import { useEffect, useState, useRef, useSyncExternalStore, type ComponentType } from "react";
import { usePathname } from "next/navigation";
import type { PrivacyCopy, PrivacyNotice } from "@/content/privacy";
import { readPrivacyPreference, subscribePrivacyPreference } from "@/lib/privacy/consent";
export interface PrivacyPanelProps {
  copy:PrivacyCopy; notice?:PrivacyNotice; configured:boolean; onClose:()=>void;
  mode?:"preferences"|"notification"; section?:"preferences"|"notice";
}
export default function PrivacyControls(props:Omit<PrivacyPanelProps,"onClose"|"mode"|"section">) {
  const [Panel,setPanel]=useState<ComponentType<PrivacyPanelProps>|null>(null);
  const [open,setOpen]=useState(false);
  const focusOrigin=useRef<HTMLElement|null>(null);
  const [section,setSection]=useState<"preferences"|"notice">("preferences");
  const [ready,setReady]=useState(false);
  const pathname=usePathname();
  const preference=useSyncExternalStore(subscribePrivacyPreference,readPrivacyPreference,()=>"unset" as const);
  useEffect(()=>{
    let active=true;
    const load=()=>import("./PrivacyPanel").then(module=>{if(active)setPanel(()=>module.default);});
    const show=(event:Event)=>{
      focusOrigin.current=document.activeElement instanceof HTMLElement?document.activeElement:null;
      setSection((event as CustomEvent<{section?:"preferences"|"notice"}>).detail?.section ?? "preferences");
      setOpen(true);void load();
    };
    window.addEventListener("fluxo:privacy-open",show);
    // Genesis removes its actual overlay after completion, including interrupted fades.
    // Its root state also covers reduced motion and bypasses; no estimated-duration timer.
    const check=()=>{
      const hasGenesis=document.querySelector(".systema-genesis-sr");
      const complete=!hasGenesis || (document.documentElement.dataset.genesisDone==="true" && !document.querySelector(".systema-genesis"));
      const available=complete && !document.querySelector('.mineral-menu-toggle[aria-expanded="true"]');
      setReady(available);
    };
    const observer=new MutationObserver(check);
    observer.observe(document.documentElement,{attributes:true,attributeFilter:["data-genesis-done","aria-expanded"],childList:true,subtree:true});
    const frame=requestAnimationFrame(check);
    return ()=>{active=false;cancelAnimationFrame(frame);observer.disconnect();window.removeEventListener("fluxo:privacy-open",show);};
  },[pathname]);
  useEffect(()=>{
    let active=true;
    if(ready && preference==="unset")void import("./PrivacyPanel").then(module=>{if(active)setPanel(()=>module.default);});
    return ()=>{active=false;};
  },[ready,preference]);
  // Recheck persisted state on every route, even when the shared layout is retained.
  const needsChoice=preference==="unset" && readPrivacyPreference()==="unset";
  function close() {
    setOpen(false);
    requestAnimationFrame(()=>{
      const origin=focusOrigin.current;
      if(origin?.isConnected)origin.focus({preventScroll:true});
      else document.querySelector<HTMLButtonElement>(".fluxo-privacy-notification .fluxo-privacy-trigger")?.focus({preventScroll:true});
    });
  }
  if(!Panel)return null;
  if(open)return <Panel {...props} key="preferences" section={section} onClose={close} />;
  return ready&&needsChoice?<Panel {...props} key="notification" mode="notification" onClose={close} />:null;
}
