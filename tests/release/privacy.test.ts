import {test} from 'node:test';import assert from 'node:assert/strict';
import {createAnalyticsTransport,type AnalyticsWindow} from '../../lib/analytics/transport';
import {ANALYTICS_EVENTS,type AnalyticsConfig} from '../../lib/analytics/events';
import {clearAnalyticsCookies,readPrivacyPreference,setPrivacyPreference,subscribePrivacyPreference,PRIVACY_STORAGE_KEY,PRIVACY_COOKIE_NAME,PRIVACY_VERSION,PRIVACY_MAX_AGE} from '../../lib/privacy/consent';
const config:AnalyticsConfig={measurementId:'G-UNITTEST',enabled:true,privacyApproved:true,manualEventsConfirmed:true,pages:[{id:'home',locale:'pt-BR',path:'/'},{id:'services',locale:'en',path:'/en/services'}],caseIds:['korus']};
function harness(){let cookie='_ga=one; _ga_UNITTEST=two; essential=stay';const writes:string[]=[];const scripts:{src:string;remove:()=>void;onload?:()=>void}[]=[];const doc={get cookie(){return cookie;},set cookie(value:string){writes.push(value);const name=value.split('=')[0];cookie=cookie.split('; ').filter(item=>!item.startsWith(name+'=')).join('; ');},createElement:()=>({src:'',remove(){}}),head:{append:(script:typeof scripts[number])=>scripts.push(script)}};const host={location:{pathname:'/',hostname:'www.example.invalid'}} as AnalyticsWindow;return {host,doc:doc as unknown as Document,writes,scripts};}
test('transport has no commands, requests or queue before consent and honors every configuration gate',()=>{for(const cfg of [config,{...config,enabled:false},{...config,privacyApproved:false},{...config,manualEventsConfirmed:false},{...config,measurementId:undefined}]){const h=harness();const t=createAnalyticsTransport(cfg,h.host,h.doc);assert.equal(t.event('page_view','/'),false);assert.equal(h.scripts.length,0);assert.equal(h.host.dataLayer,undefined);if(cfg!==config){t.consent(true);assert.equal(h.scripts.length,0);}}});
test('real command sink receives ten allowlisted events, safe config, deduplicates pages/cases and never forwards arbitrary fields',()=>{const h=harness();const t=createAnalyticsTransport(config,h.host,h.doc);t.consent(true);assert.equal(h.scripts.length,1);h.scripts[0].onload?.();for(const event of ANALYTICS_EVENTS)t.event(event,'/',{serviceId:'institutional-sites',caseId:'korus',position:'contact',targetLocale:'en',email:'private@example.invalid'} as never);t.event('page_view','/');t.event('case_view','/',{caseId:'korus'});const commands=h.host.dataLayer!.map(a=>Array.from(a as unknown[]));assert.equal(commands.filter(a=>a[0]==='event').length,10);assert.doesNotMatch(JSON.stringify(commands),/private@example|"email":|\?service/);assert.equal((commands.find(a=>a[0]==='config')![2] as {send_page_view:boolean}).send_page_view,false);t.event('page_view','/en/services');assert.equal(h.host.dataLayer!.length,commands.length+1);});
test('revocation disables transport, clears pending commands and known cookies, preserves unrelated storage; regrant works before and after script load',()=>{for(const loaded of [false,true]){const h=harness();const t=createAnalyticsTransport(config,h.host,h.doc);t.consent(true);if(loaded)h.scripts[0].onload?.();t.event('cta_click','/');t.consent(false);assert.equal(h.host['ga-disable-G-UNITTEST'],true);assert.equal(h.host.dataLayer!.length,0);assert.equal(h.doc.cookie,'essential=stay');assert.ok(h.writes.some(value=>value.includes('Domain=.example.invalid')));assert.equal(t.event('generate_lead','/'),false);h.host.gtag?.('event','rogue',{});assert.equal(h.host.dataLayer!.length,0);t.consent(true);assert.equal(h.scripts.length,loaded?1:2);assert.equal(t.event('page_view','/'),true);t.dispose();}});
test('cookie deletion is scoped to GA cookie names and known path/domain variants',()=>{const h=harness();assert.equal(clearAnalyticsCookies(h.doc,'www.example.invalid','/en/services'),2);assert.ok(h.writes.some(value=>value.includes('Path=/en/services')));assert.ok(h.writes.every(value=>!value.startsWith('essential=')));});
test('180-day cookie is the sole persistent source; legacy, expired, malformed and obsolete preferences cannot extend consent',()=>{
  const original=globalThis.window;const originalDocument=globalThis.document;
  const storage=new Map([[PRIVACY_STORAGE_KEY,JSON.stringify({v:1,analytics:true})]]);
  const writes:string[]=[];let cookie="";let blocked=false;
  const doc={get cookie(){return cookie;},set cookie(value:string){if(blocked)throw Error('blocked');writes.push(value);const pair=value.split(';')[0];const name=pair.split('=')[0];cookie=cookie.split('; ').filter(item=>item&&!item.startsWith(name+'=')).concat(pair).join('; ');},addEventListener(){},removeEventListener(){}};
  const mock={location:{hostname:'localhost',pathname:'/',protocol:'http:'},localStorage:{removeItem:(key:string)=>storage.delete(key)},dispatchEvent:()=>true,addEventListener(){},removeEventListener(){}};
  Object.assign(globalThis,{window:mock,document:doc});
  try{
    assert.equal(readPrivacyPreference(),'unset');assert.equal(writes.length,0);
    const unsubscribe=subscribePrivacyPreference(()=>{});assert.equal(storage.has(PRIVACY_STORAGE_KEY),false);unsubscribe();
    setPrivacyPreference(true);assert.equal(readPrivacyPreference(),'granted');
    assert.deepEqual(JSON.parse(decodeURIComponent(cookie.split('=')[1])),{v:PRIVACY_VERSION,analytics:true});
    assert.equal(PRIVACY_MAX_AGE,15_552_000);assert.match(writes[0],/Max-Age=15552000; Path=\/; SameSite=Lax$/);
    const count=writes.length;readPrivacyPreference();readPrivacyPreference();assert.equal(writes.length,count);
    cookie='';assert.equal(readPrivacyPreference(),'unset'); // browser-enforced expiration
    cookie=`${PRIVACY_COOKIE_NAME}=${encodeURIComponent(JSON.stringify({v:PRIVACY_VERSION-1,analytics:true}))}`;assert.equal(readPrivacyPreference(),'unset');
    cookie=`${PRIVACY_COOKIE_NAME}=%broken`;assert.equal(readPrivacyPreference(),'unset');
    mock.location.protocol='https:';setPrivacyPreference(false);assert.equal(readPrivacyPreference(),'denied');assert.match(writes.at(-1)!,/; Secure$/);
    cookie='';blocked=true;setPrivacyPreference(false);assert.equal(readPrivacyPreference(),'denied');
    setPrivacyPreference(true);assert.equal(readPrivacyPreference(),'granted');
  }finally{Object.assign(globalThis,{window:original,document:originalDocument});}
});
