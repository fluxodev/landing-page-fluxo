import assert from "node:assert/strict";
import { test } from "node:test";
import { createWheelTimeline } from "../../components/motion/orbit-controller";
import { glyphTracks, placeWheelItems, scaleAt, signalPoint, wheel } from "../../components/motion/tool-wheel-geometry";

const close = (a: number,b: number) => assert.ok(Math.abs(a-b)<.001, `${a} != ${b}`);
test("four unique real items span a full circle and preserve the original bottom pull", () => {
  for(const rotation of [0,.1,.5,.99,1,1.5,2,3,4,400]) {
    const items=placeWheelItems(rotation,4,()=>0);
    assert.deepEqual(items.map(item=>item.index),[0,1,2,3]);
    const points=new Set(items.map(item=>`${item.x.toFixed(3)},${item.y.toFixed(3)}`));
    assert.equal(points.size,4);
  }
  const initial=placeWheelItems(0,4,index=>index===0?1:0);
  close(initial[0].x,wheel.cx);close(initial[0].y,wheel.focusCy+wheel.geometryOffset);
  close(initial[0].scale,1.735);
  close(initial[2].y,wheel.ringCy-wheel.radius+wheel.geometryOffset);
  const a=placeWheelItems(4-.00001,4,()=>0), b=placeWheelItems(4+.00001,4,()=>0);
  a.forEach((point,index)=>assert.ok(Math.hypot(point.x-b[index].x,point.y-b[index].y)<.02));
});
test("each company holds the connected slot for five seconds, then moves smoothly to the next", () => {
  const steps: number[]=[];const timeline=createWheelTimeline(4,index=>steps.push(index));
  timeline.advance(4.99,true);close(timeline.rotation,0);
  timeline.advance(.01,true);close(timeline.rotation,0);
  timeline.advance(wheel.rotationDuration/2,true);close(timeline.rotation,.5);
  timeline.advance(wheel.rotationDuration/2,true);close(timeline.rotation,1);
  close(timeline.positions()[1].scale,wheel.activeScale);
  timeline.advance(4.99,true);close(timeline.rotation,1);
  timeline.advance(.01,true);close(timeline.rotation,1);
  timeline.advance(wheel.rotationDuration,true);close(timeline.rotation,2);
  assert.deepEqual(steps,[1,2]);
});
test("pausing preserves the remaining hold; reduced motion selects a real item immediately", () => {
  const timeline=createWheelTimeline(4,()=>{});
  timeline.advance(2,true);timeline.advance(20,false);close(timeline.rotation,0);
  timeline.advance(2.99,true);close(timeline.rotation,0);
  timeline.advance(.46,true);close(timeline.rotation,.5);
  timeline.goTo(3,true);close(timeline.rotation,-1);assert.equal(timeline.moving,false);
  close(timeline.positions()[3].scale,wheel.activeScale);
});
test("manual navigation keeps source interpolation and supports instantaneous reduced motion", () => {
  const steps: number[]=[];const timeline=createWheelTimeline(4,index=>steps.push(index));timeline.settle();
  timeline.move(-1);timeline.advance(wheel.rotationDuration/2,false);close(timeline.rotation,-.5);
  timeline.advance(1,false);assert.deepEqual(steps,[3]);
  timeline.move(1,true);assert.equal(timeline.rotation,0);assert.equal(timeline.moving,false);assert.deepEqual(steps,[3,0]);
  timeline.advance(20,false);assert.equal(timeline.rotation,0);
});
test("source easing, signal path continuity and original glyph masks remain intact", () => {
  close(scaleAt({from:0,to:1,start:0},wheel.scaleDuration/2),.5);
  const loop=2*Math.PI*wheel.haloRadius;
  const segment=wheel.focusCy-wheel.haloRadius-wheel.hubCy-wheel.haloRadius;
  for(const distance of [0,loop,loop+segment,2*loop+segment,2*loop+2*segment]) {
    const a=signalPoint(distance-.0001), b=signalPoint(distance+.0001);
    assert.ok(Math.hypot(a[0]-b[0],a[1]-b[1])<.001);
  }
  assert.equal(glyphTracks.length,7);
  assert.ok(glyphTracks.every(track=>track[3].length===66));
});
