"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Button from "@/components/ui/Button";
import { readPrivacyPreference, setPrivacyPreference, subscribePrivacyPreference, openPrivacyPreferences } from "@/lib/privacy/consent";
import type { PrivacyPanelProps } from "./PrivacyControls";
import "@/styles/privacy.css";
/** Native modal supplies inert background, focus containment and Escape handling.
 * A queued close event from StrictMode cleanup must not dismiss a reopened dialog. */
export default function PrivacyPanel({copy,notice,configured,onClose,mode="preferences",section="preferences"}:PrivacyPanelProps) {
  const dialog=useRef<HTMLDialogElement>(null);
  const policy=useRef<HTMLDetailsElement>(null);
  const preference=useSyncExternalStore(subscribePrivacyPreference,readPrivacyPreference,()=>"unset" as const);
  const [saved,setSaved]=useState(false);
  useEffect(()=>{
    if(mode==="notification")return;
    const previous=document.activeElement;
    const node=dialog.current;node?.showModal();
    if(section==="notice" && policy.current){
      const content=policy.current.closest<HTMLElement>(".fluxo-privacy__content");
      if(content)content.scrollTop=policy.current.offsetTop-content.offsetTop;
    }
    return ()=>{node?.close();if(previous instanceof HTMLElement&&previous.isConnected)previous.focus({preventScroll:true});};
  },[mode,section]);
  function choose(value:boolean){setPrivacyPreference(value);setSaved(true);}
  if(mode==="notification")return <aside className="fluxo-privacy-notification" aria-labelledby="privacy-notification-title" aria-describedby="privacy-notification-description">
    <h2 id="privacy-notification-title">{copy.bannerTitle}</h2>
    <p id="privacy-notification-description">{copy.bannerDescription}</p>
    <div className="fluxo-privacy__actions">
      <Button tone="mineral" variant="secondary" onClick={()=>choose(true)}>{copy.accept}</Button>
      <Button tone="mineral" variant="secondary" onClick={()=>choose(false)}>{copy.reject}</Button>
    </div>
    <button className="fluxo-privacy-trigger" type="button" aria-haspopup="dialog" onClick={()=>openPrivacyPreferences("notice")}>{copy.policy}</button>
  </aside>;
  return <dialog ref={dialog} className="fluxo-privacy" aria-labelledby="privacy-title" aria-describedby="privacy-description" onCancel={onClose} onClose={event=>{if(!event.currentTarget.open)onClose();}}>
    <div className="fluxo-privacy__header">
      <h2 id="privacy-title">{copy.title}</h2>
      <button type="button" className="fluxo-privacy__close" aria-label={copy.close} onClick={onClose}><span aria-hidden="true">×</span></button>
    </div>
    <div className="fluxo-privacy__content">
      <p id="privacy-description">{copy.description}</p>
      <h3>{copy.necessary}</h3><p>{copy.necessaryText}</p>
      <h3>{copy.analytics}</h3>
      <p>{copy[preference]}</p>{!configured&&<p>{copy.unavailable}</p>}
      <div className="fluxo-privacy__actions"><Button tone="mineral" variant="secondary" onClick={()=>choose(true)}>{copy.accept}</Button><Button tone="mineral" variant="secondary" onClick={()=>choose(false)}>{copy.reject}</Button></div>
      <p role="status">{saved?copy.saved:""}</p>
      {notice&&<details ref={policy} open={section==="notice" || undefined} className="fluxo-privacy__policy">
        <summary><h3>{notice.title}</h3></summary>
        <p className="fluxo-privacy__updated">{notice.updated}</p>
        {notice.sections.map(item=><section key={item.id} aria-labelledby={`privacy-policy-${item.id}`}>
          <h4 id={`privacy-policy-${item.id}`}>{item.title}</h4>
          {item.text.split("\n\n").map(paragraph=><p key={paragraph}>{paragraph}</p>)}
          {item.id==="privacy-contact"&&<p><a href={`mailto:${notice.controller.email}`}>{notice.controller.email}</a></p>}
          {item.id==="controller"&&<p><a href={notice.controller.website}>{notice.controller.website}</a></p>}
        </section>)}
      </details>}
    </div>
  </dialog>;
}
