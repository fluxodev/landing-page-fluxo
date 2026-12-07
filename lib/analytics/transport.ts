import {createAnalyticsClient, isAnalyticsConfigured, type AnalyticsConfig} from "./events";
import {clearAnalyticsCookies} from "../privacy/consent";
export type AnalyticsWindow = Window & {dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void; [key: `ga-disable-${string}`]: boolean};
/** Basic consent mode: the application never sends denied-consent pings or pre-consent events. */
export function createAnalyticsTransport(config:AnalyticsConfig, host:AnalyticsWindow, doc:Document) {
  const id=config.measurementId??"";
  const configured=isAnalyticsConfigured(config);
  let granted=false, loaded=false, initialized=false;
  let script:HTMLScriptElement|undefined;
  const command=(...args:unknown[])=>{if(granted&&configured)host.gtag?.(...args);};
  const client=createAnalyticsClient(config,(name,payload)=>command("event",name,payload));
  function consent(next:boolean) {
    next=next&&configured;
    if(next===granted)return;
    granted=next; host[`ga-disable-${id}`]=!next; client.consent(next);
    if(!next) {
      script?.remove();script=undefined;
      if(host.dataLayer)host.dataLayer.length=0;
      clearAnalyticsCookies(doc,host.location.hostname,host.location.pathname);
      return;
    }
    host.dataLayer??=[];
    // Google’s documented command queue requires Arguments objects.
    // eslint-disable-next-line prefer-rest-params
    host.gtag=function(){if(granted)host.dataLayer!.push(arguments);};
    if(!loaded) {
      command("consent","default",{analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
      command("js",new Date());
      initialized=false;
    } else command("consent","update",{analytics_storage:"granted"});
    if(!initialized) {
      const path=host.location.pathname.replace(/\/$/,"")||"/";
      const page=config.pages.find(page=>page.path===path);
      command("config",id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:`https://sejafluxo.com${page?.path??"/"}`,page_referrer:""});
      initialized=true;
    }
    if(!loaded) {
      script=doc.createElement("script");script.async=true;
      script.src=`https://www.googletagmanager.com/gtag/js?id=${id}`;
      script.onload=()=>{loaded=true;};
      doc.head.append(script);
    }
  }
  host[`ga-disable-${id}`]=true;
  return {consent,event:client.event,dispose(){consent(false);}};
}
