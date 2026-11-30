// Tool Wheel by Louis Studios. Adapted under MIT; docs/THIRD-PARTY-NOTICES.md.
// 220 more hand-made React components: https://studios.lou15.com/?ref=21st-code
import { glyphTracks, mod, signalPoint, wheel, type WheelPosition } from "./tool-wheel-geometry";
export interface WheelPaint {background: string; surface: string; darkSurface: string; line: string; signal: string; trail: string; font: string}
export function paintToolWheel(ctx: CanvasRenderingContext2D, width: number, height: number, dpr: number, extra: number, time: number, items: WheelPosition[], itemSurfaces: string[], colors: WheelPaint, reduced: boolean) {
  const k = width / wheel.width;
  const X = (x: number) => x * k;
  const Y = (y: number) => extra + y * k;
  const shifted = (y: number) => Y(y + wheel.geometryOffset);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = colors.line;
  ctx.lineWidth = Math.max(1, k);
  ctx.beginPath();ctx.arc(X(wheel.cx),shifted(wheel.ringCy),wheel.radius*k,0,Math.PI*2);ctx.stroke();
  ctx.beginPath();ctx.moveTo(X(wheel.cx),shifted(wheel.hubCy+wheel.haloRadius));ctx.lineTo(X(wheel.cx),shifted(wheel.focusCy-wheel.haloRadius));ctx.stroke();
  for(const cy of [wheel.hubCy,wheel.focusCy]) {
    ctx.beginPath();ctx.arc(X(wheel.cx),shifted(cy),wheel.haloRadius*k,0,Math.PI*2);ctx.fillStyle=colors.background;ctx.fill();ctx.strokeStyle=colors.line;ctx.stroke();
  }
  const disc = (x: number,y: number,r: number,surface: string) => {
    ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=surface;
    ctx.shadowColor="rgba(0,0,0,0.03)";ctx.shadowBlur=6*k*dpr;ctx.shadowOffsetY=3.5*k*dpr;ctx.fill();
    ctx.shadowColor="rgba(0,0,0,0.12)";ctx.shadowBlur=2.4*k*dpr;ctx.shadowOffsetY=1.1*k*dpr;ctx.fill();ctx.restore();
    if(surface===colors.darkSurface) {ctx.strokeStyle=colors.line;ctx.lineWidth=Math.max(1,k);ctx.stroke();}
  };
  [...items].sort((a,b)=>a.scale-b.scale).forEach(item=>disc(X(item.x),Y(item.y),wheel.discRadius*item.scale*k,itemSurfaces[item.index] || colors.surface));
  disc(X(wheel.cx),shifted(wheel.hubCy),wheel.hubRadius*k,colors.surface);
  if(reduced)return;
  const cycle=mod(time,wheel.interval);
  const frame=cycle/wheel.interval*66;
  const frameIndex=Math.floor(frame);
  ctx.fillStyle=colors.signal;ctx.font=`400 ${Math.max(6,10*k)}px ${colors.font}`;ctx.textAlign="center";ctx.textBaseline="middle";
  const step=mod(Math.floor(time/wheel.interval),items.length);
  glyphTracks.forEach(([degrees,r0,dr,mask],index)=>{
    if(mask[frameIndex]!=="1")return;
    const r=r0+dr*frame;const a=degrees*Math.PI/180;
    const hash=Math.imul(index+1,73856093)^Math.imul(Math.floor(frame/3)+1+step*31,19349663);
    const char=wheel.characters[(hash>>>0)%wheel.characters.length];
    ctx.fillText(char,X(wheel.cx+r*Math.cos(a)),shifted(wheel.focusCy+r*Math.sin(a)));
  });
  const loop=2*Math.PI*wheel.haloRadius;
  const segment=wheel.focusCy-wheel.haloRadius-(wheel.hubCy+wheel.haloRadius);
  const head=cycle/wheel.interval*(2*loop+2*segment)+3;
  ctx.lineWidth=Math.max(.8,1.25*k);ctx.lineCap="round";
  for(let index=0;index<12;index++) {
    const a=head-wheel.cometLength+wheel.cometLength*index/12;
    const b=head-wheel.cometLength+wheel.cometLength*(index+1)/12;
    const u=(index+.5)/12;
    ctx.globalAlpha=.9*Math.min(1,Math.sin(Math.PI*Math.min(1,u*1.15))*1.6);
    ctx.strokeStyle=index<6?colors.trail:colors.signal;
    const [ax,ay]=signalPoint(a),[bx,by]=signalPoint((a+b)/2),[cx,cy]=signalPoint(b);
    ctx.beginPath();ctx.moveTo(X(ax),Y(ay));ctx.quadraticCurveTo(X(2*bx-(ax+cx)/2),Y(2*by-(ay+cy)/2),X(cx),Y(cy));ctx.stroke();
  }
  ctx.globalAlpha=1;
}
