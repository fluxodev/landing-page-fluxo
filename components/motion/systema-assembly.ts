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
export type SystemaRGB = readonly [number, number, number];
export type SystemaMaterialId = "upper" | "ramp" | "spine" | "fold" | "crossbar" | "edge";
export interface SystemaGradientStop {
  readonly offset: 0 | 1;
  readonly token: string;
  readonly rgb: SystemaRGB;
  readonly opacity: number;
}
export interface SystemaMaterialSpec {
  readonly id: SystemaMaterialId;
  readonly x1: number;
  readonly y1: number;
  readonly x2: number;
  readonly y2: number;
  readonly stops: readonly [SystemaGradientStop, SystemaGradientStop];
}
export interface AffineMatrix2D {
  readonly m11: number;
  readonly m12: number;
  readonly m21: number;
  readonly m22: number;
  readonly dx: number;
  readonly dy: number;
}
export interface Fragment {
  id: string; path: string; material: Exclude<SystemaMaterialId, "edge">;
  pivot: Point; bounds: { width: number; height: number };
  initial: { x: number; y: number; scale: number; rotate: number; tilt: number };
  corridor: "above" | "below" | "right";
  interval: readonly [number, number];
  float: { x: number; y: number; rotate: number; duration: number; delay: number };
}

/** Shared official Mineral Flow gradients in the 428 × 300 Systema art-space.
 * Consumed by both MineralScene (SVG) and SystemaGenesis (Canvas 2D handoff).
 */
export const systemaMaterials: Readonly<Record<SystemaMaterialId, SystemaMaterialSpec>> = {
  upper: {
    id: "upper", x1: 205, y1: 45, x2: 365, y2: 135,
    stops: [
      { offset: 0, token: "var(--fluxo-white)", rgb: [241, 245, 242], opacity: 0.82 },
      { offset: 1, token: "var(--fluxo-silver)", rgb: [163, 179, 185], opacity: 0.58 },
    ],
  },
  ramp: {
    id: "ramp", x1: 65, y1: 145, x2: 165, y2: 176,
    stops: [
      { offset: 0, token: "var(--fluxo-deep)", rgb: [23, 79, 88], opacity: 1 },
      { offset: 1, token: "var(--fluxo-teal)", rgb: [43, 184, 166], opacity: 0.85 },
    ],
  },
  spine: {
    id: "spine", x1: 60, y1: 177, x2: 106, y2: 277,
    stops: [
      { offset: 0, token: "var(--fluxo-obsidian)", rgb: [11, 20, 27], opacity: 1 },
      { offset: 1, token: "var(--fluxo-deep)", rgb: [23, 79, 88], opacity: 1 },
    ],
  },
  fold: {
    id: "fold", x1: 174, y1: 100, x2: 222, y2: 202,
    stops: [
      { offset: 0, token: "var(--fluxo-teal)", rgb: [43, 184, 166], opacity: 0.93 },
      { offset: 1, token: "var(--fluxo-mint)", rgb: [102, 226, 197], opacity: 0.98 },
    ],
  },
  crossbar: {
    id: "crossbar", x1: 184, y1: 199, x2: 349, y2: 218,
    stops: [
      { offset: 0, token: "var(--fluxo-teal)", rgb: [43, 184, 166], opacity: 0.75 },
      { offset: 1, token: "var(--fluxo-white)", rgb: [241, 245, 242], opacity: 0.78 },
    ],
  },
  edge: {
    id: "edge", x1: 170, y1: 60, x2: 270, y2: 264,
    stops: [
      { offset: 0, token: "var(--fluxo-white)", rgb: [241, 245, 242], opacity: 0.38 },
      { offset: 1, token: "var(--fluxo-mint)", rgb: [102, 226, 197], opacity: 0.1 },
    ],
  },
};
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

/** Exact 2D affine matrix equivalent to `poseTransform(pose, pivot)` for Canvas 2D `transform(m11, m12, m21, m22, dx, dy)`. */
export function poseMatrix(pose: Pose, pivot: Point): AffineMatrix2D {
  const rad = (pose.rotate * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const tanTilt = Math.tan((pose.tilt * Math.PI) / 180);
  const m11 = cos * pose.scale;
  const m12 = sin * pose.scale;
  const m21 = pose.scale * (cos * tanTilt - sin);
  const m22 = pose.scale * (sin * tanTilt + cos);
  return {
    m11,
    m12,
    m21,
    m22,
    dx: pose.x - m11 * pivot.x - m21 * pivot.y,
    dy: pose.y - m12 * pivot.x - m22 * pivot.y,
  };
}

export function applyPoseToPoint(ax: number, ay: number, pose: Pose, pivot: Point): Point {
  const m = poseMatrix(pose, pivot);
  return {
    x: m.m11 * ax + m.m21 * ay + m.dx,
    y: m.m12 * ax + m.m22 * ay + m.dy,
  };
}

/** Native travel before the following section becomes visible. */
export function assemblyDistance(trackHeight:number,stageHeight:number,viewportHeight:number) {
  return Math.max(1,(trackHeight-Math.max(stageHeight,viewportHeight))*assembly.completeAt);
}
export function assemblyProgress(scrollY:number,origin:number,distance:number) {
  return clamp((scrollY-origin)/Math.max(1,distance));
}
