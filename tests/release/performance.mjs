import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import zlib from "node:zlib";
import {createRequire} from "node:module";
import {pathToFileURL} from "node:url";
const resolve=createRequire(import.meta.url).resolve;
const runtime=path.join(os.homedir(),".cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules");
const imported=await import(pathToFileURL(resolve("playwright",{paths:[process.cwd(),runtime]})).href);
const {chromium}=imported.default??imported;
const base=process.env.FLUXO_LOCAL_BASE_URL||"http://localhost:3000";
if(!/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(base))throw new Error("Local URL required");
const stage=process.env.FLUXO_PERF_STAGE||"baseline";
const repeats=Number(process.env.FLUXO_PERF_RUNS||3);
const windowMs=18000;
const routes=(process.env.FLUXO_PERF_PATHS||"/,/servicos,/cases,/en,/en/services,/en/cases").split(",");
const devices={mobile:{viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,cpu:4,latency:150,download:1600000/8,upload:750000/8},desktop:{viewport:{width:1440,height:900},deviceScaleFactor:1,isMobile:false,hasTouch:false,cpu:1,latency:40,download:10000000/8,upload:5000000/8}};
const folder="docs/evidence/seo-release-readiness";
const browser=await chromium.launch({headless:true,executablePath:"/usr/bin/google-chrome"});
let report={stage,browser:browser.version(),node:process.version,method:{windowMs,repeats,devices,cache:"new context per run; browser cache disabled; production server warmed",metrics:"native PerformanceObserver + Navigation Timing + CDP; not Lighthouse, not field INP/CrUX",tbt:"NOT RUN (Lighthouse unavailable); observedBlockingMs is sum of duration-50 over long tasks during the fixed window",speedIndex:"NOT RUN",gpu:"headless; no physical GPU/VRAM measurement",machine:{platform:os.platform(),cpu:os.cpus()[0]?.model,logicalCpus:os.cpus().length,totalMemory:os.totalmem()}},runs:[]};
if(process.env.FLUXO_PERF_RESUME === "true") {report=JSON.parse(fs.readFileSync(path.join(folder,`${stage}-performance.json`),"utf8"));report.resumeNote="Process ended after 33 completed runs; resumed remaining runs with same build, browser and conditions. Existing successful measurements preserved.";}
const sizes=new Map();
function save(){fs.writeFileSync(path.join(folder,`${stage}-performance.json`),JSON.stringify(report,null,2)+"\n");}
try{
 for(const [device,settings] of Object.entries(devices))for(const route of routes)for(let repeat=1;repeat<=repeats;repeat++){
  if(report.runs.some(run=>run.route===route&&run.device===device&&run.repeat===repeat&&!run.error))continue;
  const context=await browser.newContext({viewport:settings.viewport,deviceScaleFactor:settings.deviceScaleFactor,isMobile:settings.isMobile,hasTouch:settings.hasTouch,reducedMotion:"no-preference"});
  await context.route("**/*",request=>["localhost","127.0.0.1"].includes(new URL(request.request().url()).hostname)?request.continue():request.abort());
  const page=await context.newPage();const cdp=await context.newCDPSession(page);
  await cdp.send("Network.enable");await cdp.send("Network.setCacheDisabled",{cacheDisabled:true});
  await cdp.send("Network.emulateNetworkConditions",{offline:false,latency:settings.latency,downloadThroughput:settings.download,uploadThroughput:settings.upload,connectionType:device==="mobile"?"cellular4g":"wifi"});
  await cdp.send("Emulation.setCPUThrottlingRate",{rate:settings.cpu});await cdp.send("Performance.enable");
  const responses=new Map();const resources=[];const errors=[];
  page.on("pageerror",error=>errors.push(error.message));
  cdp.on("Network.responseReceived",event=>responses.set(event.requestId,{requestId:event.requestId,url:event.response.url,type:event.type,mime:event.response.mimeType,status:event.response.status,fromDiskCache:event.response.fromDiskCache}));
  cdp.on("Network.loadingFinished",event=>{const resource=responses.get(event.requestId);if(resource)resources.push({...resource,encodedBytes:event.encodedDataLength});});
  await page.addInitScript(()=>{
   const data={lcp:[],shifts:[],longTasks:[],events:[],visibility:{}};window.__fluxoPerf=data;
   for(const [type,key] of [["largest-contentful-paint","lcp"],["layout-shift","shifts"],["longtask","longTasks"],["event","events"]]){
    try{new PerformanceObserver(list=>{for(const entry of list.getEntries())data[key].push({start:entry.startTime,duration:entry.duration,value:entry.value,recentInput:entry.hadRecentInput,size:entry.size,tag:entry.element?.tagName,id:entry.element?.id,url:entry.url,interactionId:entry.interactionId,processingStart:entry.processingStart,processingEnd:entry.processingEnd,attribution:entry.attribution?.map(item=>({name:item.name,containerId:item.containerId,containerType:item.containerType}))});}).observe({type,buffered:true,...(type==="event"?{durationThreshold:16}:{})});}catch{}
   }
   const timer=setInterval(()=>{
    for(const [name,selector] of [["header",".mineral-header"],["h1","h1"],["cta",".mineral-hero-copy a"]]){
     const node=document.querySelector(selector);if(!node||data.visibility[name]?.fullyVisibleAt!==undefined)continue;
     const box=node.getBoundingClientRect();let opacity=1,visible=box.width>0&&box.height>0;let pointer=true;
     for(let el=node;el;el=el.parentElement){const style=getComputedStyle(el);opacity*=Number(style.opacity);if(style.display==="none"||style.visibility==="hidden")visible=false;if(style.pointerEvents==="none")pointer=false;}
     data.visibility[name]??={};const item=data.visibility[name];
     if(visible&&opacity>.05&&item.firstVisibleAt===undefined)item.firstVisibleAt=performance.now();
     if(visible&&opacity>=.95){item.fullyVisibleAt=performance.now();item.pointerEnabled=pointer;}
    }
    if(performance.now()>20000)clearInterval(timer);
   },100);
  });
  const started=Date.now();let status;
  try{
   const response=await page.goto(base+route,{waitUntil:"domcontentloaded",timeout:60000});status=response.status();
   await page.waitForTimeout(Math.max(0,windowMs-(Date.now()-started)));
   const observed=await page.evaluate(()=>{
    const data=window.__fluxoPerf;let cls=0,session=0,start=0,last=0;
    for(const entry of data.shifts){if(entry.recentInput)continue;if(entry.start-last>1000||entry.start-start>5000){session=entry.value;start=entry.start;}else session+=entry.value;last=entry.start;cls=Math.max(cls,session);}
    const navigation=performance.getEntriesByType("navigation")[0]?.toJSON();
    const foldImages=[...document.images].filter(image=>{const rect=image.getBoundingClientRect();return rect.top<innerHeight&&rect.bottom>0&&rect.width>0&&rect.height>0;}).map(image=>image.currentSrc||image.src);
    return {...data,cls,navigation,paints:performance.getEntriesByType("paint").map(entry=>entry.toJSON()),foldImages,resources:performance.getEntriesByType("resource").map(entry=>entry.toJSON()),genesisDone:document.documentElement.dataset.genesisDone,heap:performance.memory?{used:performance.memory.usedJSHeapSize,total:performance.memory.totalJSHeapSize,limit:performance.memory.jsHeapSizeLimit}:undefined};
   });
   const metrics=(await cdp.send("Performance.getMetrics")).metrics;const heap=await cdp.send("Runtime.getHeapUsage");
   for(const resource of resources){
    if(!sizes.has(resource.url)&&["Script","Stylesheet","Font","Image","Document"].includes(resource.type)){
     try{const body=await cdp.send("Network.getResponseBody",{requestId:resource.requestId});const buffer=Buffer.from(body.body,body.base64Encoded?"base64":"utf8");sizes.set(resource.url,{decodedBytes:buffer.length,gzipBytes:zlib.gzipSync(buffer).length});}catch{}
    }
    Object.assign(resource,sizes.get(resource.url)??{});
   }
   const byType=type=>resources.filter(resource=>resource.type===type);
   const sum=(items,key)=>items.reduce((total,item)=>total+(item[key]??0),0);
   const lcp=observed.lcp.at(-1);
   const summary={lcpMs:lcp?.start,cls:observed.cls,fcpMs:observed.paints.find(entry=>entry.name==="first-contentful-paint")?.startTime,ttfbMs:observed.navigation?.responseStart,transferBytes:sum(resources,"encodedBytes"),jsGzipBytes:sum(byType("Script"),"gzipBytes"),cssGzipBytes:sum(byType("Stylesheet"),"gzipBytes"),fontBytes:sum(byType("Font"),"decodedBytes"),foldImageBytes:sum(resources.filter(resource=>resource.type==="Image"&&observed.foldImages.includes(resource.url)),"encodedBytes"),imageTransferBytes:sum(byType("Image"),"encodedBytes"),requests:resources.length,longTaskCount:observed.longTasks.length,maxLongTaskMs:Math.max(0,...observed.longTasks.map(entry=>entry.duration)),observedBlockingMs:observed.longTasks.reduce((total,entry)=>total+Math.max(0,entry.duration-50),0),scriptExecutionMs:(metrics.find(metric=>metric.name==="ScriptDuration")?.value??0)*1000,taskDurationMs:(metrics.find(metric=>metric.name==="TaskDuration")?.value??0)*1000,heapUsedBytes:heap.usedSize,lcpElement:lcp?{tag:lcp.tag,id:lcp.id,url:lcp.url,size:lcp.size}:undefined,visibility:observed.visibility,genesisDone:observed.genesisDone};
   report.runs.push({route,device,repeat,status,summary,observed,resources,errors});save();console.log(JSON.stringify({stage,route,device,repeat,...summary}));
  }catch(error){report.runs.push({route,device,repeat,status,error:String(error)});save();console.log(JSON.stringify({route,device,repeat,error:String(error)}));}
  await context.close();
 }
}finally{save();await browser.close();}
