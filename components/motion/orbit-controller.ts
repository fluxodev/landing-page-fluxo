// Tool Wheel by Louis Studios, adapted under MIT. See docs/THIRD-PARTY-NOTICES.md.
// Original component: https://studios.lou15.com/?ref=21st-code
import { easeInOutQuad, mod, placeWheelItems, scaleAt, wheel, type WheelTween } from "./tool-wheel-geometry";
import { paintToolWheel, type WheelPaint } from "./tool-wheel-painter";

/** Smooth source-inspired steps; each company rests in the connected slot for five seconds. */
export function createWheelTimeline(count: number, onStep: (index: number) => void) {
  let time = 0, angle = 0, shown = 0, nextAt: number = wheel.dwellSeconds;
  let transition: {from: number; to: number; start: number; duration: number} | null = null;
  const scales = new Map<number, WheelTween>([[0,{from:1,to:1,start:-1}]]);
  const scale = (index: number) => scaleAt(scales.get(index),time);
  const commitActive = () => {
    const next = Math.floor(angle + (1 - wheel.switchAt));
    while(shown !== next) {
      const to = shown + (next > shown ? 1 : -1);
      scales.set(shown,{from:scale(shown),to:0,start:time});
      scales.set(to,{from:scale(to),to:1,start:time});
      shown=to;onStep(mod(to,count));
    }
    for(const [index,tween] of scales) if(tween.to===0 && time-tween.start>wheel.scaleDuration+.05)scales.delete(index);
  };
  const settle = () => {
    angle=transition?.to ?? Math.round(angle);transition=null;nextAt=time+wheel.dwellSeconds;
    scales.clear();scales.set(angle,{from:1,to:1,start:time-wheel.scaleDuration});
    if(shown!==angle){shown=angle;onStep(mod(shown,count));}
  };
  const goTo = (target: number,instant=false) => {
    let delta=mod(target-angle,count);if(delta>count/2)delta-=count;
    if(Math.abs(delta)<.00001)return;
    transition={from:angle,to:Math.round(angle+delta),start:time,duration:wheel.rotationDuration*Math.sqrt(Math.abs(delta))};
    if(instant)settle();
  };
  return {
    get time(){return time;}, get rotation(){return angle;}, get target(){return transition?.to ?? Math.round(angle);},
    get moving(){return Boolean(transition) || [...scales.values()].some(tween=>time<tween.start+wheel.scaleDuration);},
    positions:()=>placeWheelItems(angle,count,index=>scale(index)),
    advance(delta: number,autoplay: boolean) {
      time+=delta;
      if(!transition && !autoplay){nextAt+=delta;return;}
      while(true) {
        if(!transition) {
          if(!autoplay || time<nextAt)break;
          transition={from:angle,to:Math.round(angle)+1,start:nextAt,duration:wheel.rotationDuration};
        }
        const complete=time >= transition.start+transition.duration-1e-9;
        const progress=complete?1:Math.min(1,Math.max(0,(time-transition.start)/transition.duration));
        angle=transition.from+(transition.to-transition.from)*easeInOutQuad(progress);
        commitActive();
        if(progress<1)break;
        const end=transition.start+transition.duration;
        settle();nextAt=(autoplay?end:time)+wheel.dwellSeconds;
      }
    },
    move(direction: number,instant=false){goTo(Math.round(angle)+direction,instant);},goTo,settle,
  };
}

/** Original Canvas 2D drawing + semantic HTML image/disclosure overlays. No React updates per frame. */
export function createOrbitController(host: HTMLElement, onStep: (index: number) => void, onMoving: (value: boolean) => void) {
  const stage=host.querySelector<HTMLElement>(".mineral-orbit__canvas")!;
  const canvas=host.querySelector<HTMLCanvasElement>(".mineral-orbit__paint")!;
  const nodes=Array.from(host.querySelectorAll<HTMLElement>(".mineral-orbit__arm"));
  const hub=host.querySelector<HTMLElement>(".mineral-orbit__hub")!;
  const ctx=canvas.getContext("2d");
  const timeline=createWheelTimeline(nodes.length,onStep);
  let itemSurfaces: string[] = [];
  let running=false,active=false,reduced=true,manual=false,disposed=false,moving=false;
  let raf=0,last=-1,width=0,height=0,extra=0,dpr=1,speed=0;
  let colors: WheelPaint;
  const reportMoving = () => {if(moving!==timeline.moving) {moving=timeline.moving;onMoving(moving);}};
  const draw = () => {
    if(disposed || !width)return;
    const k=width/wheel.width;
    const positions=timeline.positions();
    if(ctx)paintToolWheel(ctx,width,height,dpr,extra,timeline.time,positions,itemSurfaces,colors,reduced);
    positions.forEach(item=>{
      const node=nodes[item.index];const diameter=wheel.discRadius*2*item.scale*k;
      const hitSize=Math.max(44,diameter);
      node.style.left="0";node.style.top="0";node.style.margin="0";
      node.style.width=`${hitSize}px`;node.style.height=`${hitSize}px`;
      const face=node.querySelector<HTMLElement>(".mineral-orbit__disc")!;
      face.style.transform="translate(-50%, -50%)";
      face.style.width=`${diameter}px`;face.style.height=`${diameter}px`;
      node.style.transform=`translate(${item.x*k-hitSize/2}px,${extra+item.y*k-hitSize/2}px)`;
      node.style.zIndex=item.scale>1.01?"3":"2";
    });
    const hubDiameter=wheel.hubRadius*2*k;
    hub.style.width=`${hubDiameter}px`;hub.style.height=`${hubDiameter}px`;
    hub.style.transform=`translate(${wheel.cx*k-hubDiameter/2}px,${extra+(wheel.hubCy+wheel.geometryOffset)*k-hubDiameter/2}px)`;
    reportMoving();
  };
  const stop = () => {cancelAnimationFrame(raf);raf=0;last=-1;};
  const shouldRun = () => active && !reduced && (running || manual || speed > 0);
  const tick = (now: number) => {
    raf=0;if(disposed || !shouldRun())return;
    const dt=last<0?0:Math.min(.1,Math.max(0,(now-last)/1000));last=now;
    // A short velocity ramp pauses at the current angle, with no reset on resume.
    const ramp=dt/wheel.pauseDuration;
    speed=running?Math.min(1,speed+ramp):Math.max(0,speed-ramp);
    timeline.advance(manual?dt:dt*speed,!manual && speed>0);draw();
    if(manual && !timeline.moving)manual=false;
    if(shouldRun())raf=requestAnimationFrame(tick);else last=-1;
  };
  const wake = () => {if(shouldRun()) {if(!raf)raf=requestAnimationFrame(tick);} else stop();};
  const resize = () => {
    if(disposed)return;
    width=stage.clientWidth;const k=width/wheel.width;
    const heading=host.querySelector<HTMLElement>(".flow-section__header");
    extra=Math.max(0,(heading?.offsetHeight || 0)-131.3*k-1.5);
    host.style.setProperty("--wheel-extra",`${extra}px`);
    height=wheel.height*k+extra;
    dpr=Math.min(1.5,window.devicePixelRatio || 1);
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
    const style=getComputedStyle(host);
    colors={background:getComputedStyle(stage).backgroundColor,surface:style.getPropertyValue("--fluxo-white").trim(),darkSurface:style.getPropertyValue("--fluxo-obsidian").trim(),line:getComputedStyle(host.querySelector(".mineral-orbit__rings")!).borderTopColor,signal:style.getPropertyValue("--fluxo-mint").trim(),trail:style.getPropertyValue("--fluxo-teal").trim(),font:style.fontFamily};
    itemSurfaces=nodes.map(node=>getComputedStyle(node.querySelector(".mineral-orbit__disc")!).getPropertyValue("--orbit-company-surface").trim());
    draw();
  };
  nodes.forEach(node=>{node.style.left="0";node.style.top="0";node.style.margin="0";node.querySelector<HTMLElement>(".mineral-orbit__disc")!.style.transform="translate(-50%, -50%)";});
  hub.style.left="0";hub.style.top="0";
  host.dataset.renderer=ctx?"canvas2d":"static";
  const observer=new ResizeObserver(resize);observer.observe(stage);
  const heading=host.querySelector<HTMLElement>(".flow-section__header");if(heading)observer.observe(heading);
  document.fonts?.ready.then(()=>{if(!disposed)resize();});resize();
  return {
    move(direction: number,instant=false) {timeline.move(direction,instant || reduced);manual=!(instant || reduced);draw();wake();},
    goTo(index: number,instant=false) {timeline.goTo(index,instant || reduced);manual=!(instant || reduced)&&timeline.moving;draw();wake();},
    setRunning(value: boolean) {running=value;wake();},
    setActivity(value: boolean) {active=value;if(!value)speed=0;wake();},
    setReduced(value: boolean) {reduced=value;if(value){speed=0;timeline.settle();manual=false;draw();}wake();},
    dispose() {disposed=true;stop();observer.disconnect();delete host.dataset.renderer;},
  };
}
