/** FLX-HOME-01B. Art-space measurements from official raster 01 (428 × 300).
 * An artistic SVG reconstruction, never the institutional vector master.
 * All faces share B/C/D; transforms become exact identity at completion.
 */
export const assembly = {
  width: 428, height: 300,
  completeAt: .9,
  desktopTravelVh: 120, compactTravelVh: 100,
  compactWidth: 1100, minimumStageHeight: 680,
  floatFadeEnd: .3,
} as const;
export const joints = { B: [169, 89], C: [303, 146], D: [169, 211] } as const;
export interface Point { x: number; y: number }
export interface Pose extends Point { scale: number; rotate: number; tilt: number }
export interface Fragment {
  id: string; path: string; material: string;
  pivot: Point; bounds: { width: number; height: number };
  initial: { x: number; y: number; scale: number; rotate: number; tilt: number };
  corridor: "above" | "below" | "right";
  interval: readonly [number, number];
  float: { x: number; y: number; rotate: number; duration: number; delay: number };
}
export const fragments: readonly Fragment[] = [
  { id: "spine", material: "spine", path: "M37 163Q20 169 20 184V263Q20 285 43 278L169 211Z", pivot: {x:94.5,y:221}, bounds:{width:149,height:116}, initial:{x:.13,y:.84,scale:.72,rotate:-12,tilt:8}, corridor:"below", interval:[0,.88], float:{x:3,y:5,rotate:.7,duration:9,delay:-2} },
  { id: "ramp", material: "ramp", path: "M37 163 159 94Q169 87 181 89L169 100V203Q169 211 176 214L169 211Z", pivot:{x:103,y:151}, bounds:{width:144,height:125}, initial:{x:.15,y:.23,scale:.76,rotate:14,tilt:-10}, corridor:"above", interval:[.04,.85], float:{x:4,y:3,rotate:.6,duration:10,delay:-5} },
  { id: "upper-arm", material: "upper", path: "M169 100V89L285 22Q300 14 314 22L398 65Q416 78 402 91L309 144Q303 147 296 143L184 91Q169 84 169 100Z", pivot:{x:289,y:82}, bounds:{width:239,height:128}, initial:{x:.84,y:.25,scale:.64,rotate:-16,tilt:12}, corridor:"right", interval:[.02,.83], float:{x:3,y:4,rotate:.8,duration:11,delay:-6} },
  { id: "crossbar", material: "crossbar", path: "M169 211 303 146 378 184Q392 195 379 204L290 253Q276 261 263 254Z", pivot:{x:277,y:202}, bounds:{width:216,height:115}, initial:{x:.84,y:.84,scale:.7,rotate:17,tilt:-9}, corridor:"below", interval:[.09,.93], float:{x:4,y:4,rotate:.7,duration:8.5,delay:-3} },
  { id: "fold", material: "fold", path: "M169 100Q169 84 184 91L303 146 184 209Q169 217 169 203Z", pivot:{x:224,y:151}, bounds:{width:134,height:123}, initial:{x:.72,y:.56,scale:.74,rotate:-9,tilt:7}, corridor:"right", interval:[.16,.9], float:{x:2,y:5,rotate:.5,duration:12,delay:-7} },
];
export interface AssemblyLayout {
  width: number; height: number; compact: boolean; fits: boolean;
  final: { x: number; y: number; scale: number };
  contentTop: number; contentBottom: number; headerBottom: number;
}
const clamp = (n: number) => Math.min(1,Math.max(0,n));
const smooth = (n: number) => { const t=clamp(n); return t*t*(3-2*t); };
const lerp = (a:number,b:number,t:number) => a+(b-a)*t;
export function createAssemblyLayout(width:number,height:number,contentTop:number,contentBottom:number,headerBottom:number): AssemblyLayout {
  const compact=width<=assembly.compactWidth;
  const available=compact ? Math.max(100,height-contentBottom-28) : height*.64;
  const artWidth=Math.min(compact?width*.94:width*.49,920,available*assembly.width/assembly.height);
  const scale=artWidth/assembly.width;
  return { width,height,compact,contentTop,contentBottom,headerBottom,
    fits:height>=assembly.minimumStageHeight && contentBottom<height-110,
    final:{x:compact?(width-artWidth)/2:width-artWidth-width*.035,y:compact?height-artWidth*assembly.height/assembly.width-14:height*.27,scale} };
}
export function fragmentPose(fragment:Fragment, progress:number, layout:AssemblyLayout):Pose {
  const p=clamp(Number.isFinite(progress)?progress:1);
  const final={x:layout.final.x+fragment.pivot.x*layout.final.scale,y:layout.final.y+fragment.pivot.y*layout.final.scale,scale:layout.final.scale,rotate:0,tilt:0};
  if(p>=fragment.interval[1]) return final;
  const compact=layout.compact;
  const topGap=Math.max(20,layout.contentTop-layout.headerBottom-12);
  const bottomGap=Math.max(50,layout.height-layout.contentBottom-24);
  const angle=fragment.initial.rotate*Math.PI/180;
  const skewedWidth=fragment.bounds.width+Math.abs(Math.tan(fragment.initial.tilt*Math.PI/180))*fragment.bounds.height;
  const unitWidth=Math.abs(Math.cos(angle))*skewedWidth+Math.abs(Math.sin(angle))*fragment.bounds.height;
  const unitHeight=Math.abs(Math.sin(angle))*skewedWidth+Math.abs(Math.cos(angle))*fragment.bounds.height;
  let scale=layout.final.scale*fragment.initial.scale;
  let x=layout.width*fragment.initial.x;
  let y=layout.height*fragment.initial.y;
  if(compact && (fragment.corridor==="above" || fragment.id==="upper-arm")) {
    scale=Math.min(scale,Math.max(8,topGap-12)/unitHeight);
    y=layout.headerBottom+6+topGap/2;
    x=layout.width*(fragment.id==="upper-arm"?.82:.15);
  } else if(fragment.corridor==="above") {
    scale=Math.min(scale,Math.max(8,topGap-12)/unitHeight);
    y=layout.headerBottom+topGap/2+6;
  } else if(fragment.corridor==="below" || compact) {
    scale=Math.min(scale,bottomGap*.65/fragment.bounds.height);
    y=layout.contentBottom+12+bottomGap*(fragment.id==="fold"?.4:.7);
  }
  // Keep the initial face inside the stage, including its small ambient motion.
  const halfX=unitWidth*scale*.5+12;
  const halfY=unitHeight*scale*.5+12;
  x=Math.max(halfX,Math.min(layout.width-halfX,x));
  y=Math.max(layout.headerBottom+halfY,Math.min(layout.height-halfY,y));
  const t=clamp((p-fragment.interval[0])/(fragment.interval[1]-fragment.interval[0]));
  const travel=smooth(t);
  // Upper/lower corridors lead around the commercial copy before connection.
  const waypoint={x:compact?layout.width*.64:layout.width*.73,y:fragment.corridor==="above"?y:fragment.corridor==="below"?Math.max(y,final.y):lerp(y,final.y,.5)};
  const position=t<.45 ? smooth(t/.45) : smooth((t-.45)/.55);
  return {x:t<.45?lerp(x,waypoint.x,position):lerp(waypoint.x,final.x,position),y:t<.45?lerp(y,waypoint.y,position):lerp(waypoint.y,final.y,position),scale:lerp(scale,final.scale,travel),rotate:lerp(fragment.initial.rotate,0,smooth(t/.88)),tilt:lerp(fragment.initial.tilt,0,travel)};
}
export function poseTransform(pose:Pose,pivot:Point) {
  return `translate(${pose.x} ${pose.y}) rotate(${pose.rotate}) skewX(${pose.tilt}) scale(${pose.scale}) translate(${-pivot.x} ${-pivot.y})`;
}

/** Native travel before the following section becomes visible. */
export function assemblyDistance(trackHeight:number,stageHeight:number,viewportHeight:number) {
  return Math.max(1,(trackHeight-Math.max(stageHeight,viewportHeight))*assembly.completeAt);
}
export function assemblyProgress(scrollY:number,origin:number,distance:number) {
  return clamp((scrollY-origin)/Math.max(1,distance));
}
