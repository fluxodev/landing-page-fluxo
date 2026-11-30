import { test } from "node:test";
import assert from "node:assert/strict";
import { assembly, assemblyDistance, assemblyProgress, fragments, joints, createAssemblyLayout, fragmentPose, poseTransform } from "../../components/motion/systema-assembly";
const desktop=createAssemblyLayout(1440,900,334,650,114);
test("exactly five actual Systema faces share the official art-space",()=>{
 assert.equal(fragments.length,5);assert.equal(new Set(fragments.map(f=>f.id)).size,5);
 assert.deepEqual([assembly.width,assembly.height],[428,300]);
 assert.deepEqual(joints,{B:[169,89],C:[303,146],D:[169,211]});
});
test("all faces converge exactly onto one common coordinate frame",()=>{
 for(const face of fragments){const p=fragmentPose(face,1,desktop);assert.equal(p.rotate,0);assert.equal(p.tilt,0);assert.equal(p.scale,desktop.final.scale);assert.ok(Math.abs(p.x-face.pivot.x*p.scale-desktop.final.x)<1e-10);assert.ok(Math.abs(p.y-face.pivot.y*p.scale-desktop.final.y)<1e-10);assert.deepEqual(fragmentPose(face,.999,desktop),p);}
});
test("initial composition occupies four quadrants instead of a right-side container",()=>{
 const positions=fragments.map(f=>fragmentPose(f,0,desktop));
 for(const [left,top] of [[true,true],[false,true],[true,false],[false,false]]) assert.ok(positions.some(p=>(p.x<desktop.width/2)===left && (p.y<desktop.height/2)===top));
 assert.ok(positions.every(p=>p.y>desktop.headerBottom));
});
test("seeking backward returns identical geometry with no temporal dependency",()=>{
 const forward=[0,.25,.5,.75,1].map(p=>fragments.map(f=>fragmentPose(f,p,desktop)));
 for(let i=4;i>=0;i--) assert.deepEqual(fragments.map(f=>fragmentPose(f,[0,.25,.5,.75,1][i],desktop)),forward[i]);
});
test("poses remain finite through resize, progress bounds and invalid progress",()=>{
 for(const [w,h] of [[320,680],[390,844],[768,1024],[1024,768],[1440,900],[1920,1080]]) {
  const layout=createAssemblyLayout(w,h,145,h*.62,84);
  for(const p of [-1,0,.1,.25,.5,.75,1,2,NaN,Infinity]) for(const face of fragments) assert.ok(Object.values(fragmentPose(face,p,layout)).every(Number.isFinite));
 }
});
test("compact final art fits below the commercial copy",()=>{
 const layout=createAssemblyLayout(390,844,145,536,84);assert.equal(layout.compact,true);
 assert.ok(layout.final.y>=layout.contentBottom+10);
 assert.ok(layout.final.x>=0 && layout.final.x+428*layout.final.scale<=390);
 assert.ok(layout.final.y+300*layout.final.scale<=844);
});
test("short viewports have an explicit static fallback",()=>{assert.equal(createAssemblyLayout(390,600,110,480,84).fits,false);});
test("completion includes a short native-scroll hold",()=>{assert.ok(assembly.completeAt<1 && assembly.completeAt>=.9);assert.ok(assembly.desktopTravelVh>=100 && assembly.desktopTravelVh<=140);});
test("SVG transform uses the face pivot in one shared space",()=>{assert.equal(poseTransform({x:10,y:20,rotate:0,tilt:0,scale:2},{x:3,y:4}),"translate(10 20) rotate(0) skewX(0) scale(2) translate(-3 -4)");});

test("resize recalibrates native distance without retaining previous progress",()=>{
 const desktopDistance=assemblyDistance(1980,900,900), normalDistance=assemblyDistance(1584,720,720);
 assert.equal(assemblyProgress(486,0,desktopDistance),.5);
 assert.equal(assemblyProgress(0,0,normalDistance),0);
 assert.ok(Math.abs(assemblyProgress(194,0,normalDistance)-.2494855967)<1e-9);
 assert.equal(assemblyProgress(200,200,normalDistance),0);
});
test("dynamic viewport still completes before the next section enters",()=>{
 const distance=assemblyDistance(1688,844,900);
 assert.ok(distance<1688-900);
 assert.equal(assemblyProgress(distance,0,distance),1);
 assert.equal(assemblyDistance(600,600,600),1);
});

test("top load maps to separated pose (progress 0) and restored scroll maps to exact intermediate/complete pose",()=>{
 const distance=assemblyDistance(1980,900,900);
 const topProgress=assemblyProgress(0,0,distance);
 assert.equal(topProgress,0);
 for(const face of fragments) {
  const initial=fragmentPose(face,topProgress,desktop);
  const united=fragmentPose(face,1,desktop);
  assert.notDeepEqual(initial,united,`${face.id} must start separated at scrollY=0`);
  assert.notEqual(initial.rotate,0,`${face.id} must preserve initial rotation at scrollY=0`);
 }
 const midProgress=assemblyProgress(distance*0.5,0,distance);
 assert.equal(midProgress,0.5);
 const endProgress=assemblyProgress(distance,0,distance);
 assert.equal(endProgress,1);
});
