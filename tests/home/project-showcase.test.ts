import { test } from "node:test";
import assert from "node:assert/strict";
import { projects, getShowcaseProjects } from "../../content/projects";
import { projectAtProgress, progressForProject, showcaseDistance, showcaseMotion } from "../../components/motion/project-showcase";
import type { Project } from "../../content/types";

test("review demonstrations never become public without consent and editorial approval", () => {
  assert.deepEqual(getShowcaseProjects("published").map(p => p.id), ["alfa-tabelas", "une", "korus"]);
  assert.deepEqual(getShowcaseProjects("preview").map(p => p.id), ["alfa-tabelas", "une", "korus"]);
  const source = projects.find(p=>p.id === "une")!;
  const approved: Project = { ...source, status:"approved", authorization:{state:"authorized",evidence:"test consent"}, showcase:{...source.showcase!,reviewOnly:false} };
  assert.equal(getShowcaseProjects("published",[approved]).length,1);
  assert.equal(getShowcaseProjects("published",[{...approved,showcase:{...approved.showcase!,reviewOnly:true}}]).length,0);
  assert.equal(getShowcaseProjects("published",[{...approved,status:"proposed"}]).length,0);
  assert.equal(getShowcaseProjects("published",[{...approved,authorization:{state:"authorized",evidence:" "}}]).length,0);
  assert.equal(getShowcaseProjects("preview",[{...source,authorization:{state:"denied"}}]).length,0);
  for (const status of ["pending","conditional"] as const) assert.equal(getShowcaseProjects("preview",[{...source,status}]).length,0);
});

test("zero projects produces no selection or travel",()=>{
  assert.equal(projectAtProgress(.7,0),-1);
  assert.equal(showcaseDistance(0,false),0);
  assert.equal(progressForProject(0,0),0);
  assert.deepEqual(getShowcaseProjects("preview",[]),[]);
});
for(const count of [1,2,5,20]) test(`timeline handles ${count} projects, direct selection and reverse traversal`,()=>{
  const visited:number[] = [];
  for(let step=0;step<=1000;step++) visited.push(projectAtProgress(step/1000,count));
  assert.deepEqual([...new Set(visited)],Array.from({length:count},(_,i)=>i));
  const reverse=Array.from({length:1001},(_,step)=>projectAtProgress((1000-step)/1000,count));
  assert.deepEqual(reverse,visited.toReversed());
  for(let i=0;i<count;i++) assert.equal(projectAtProgress(progressForProject(i,count),count),i);
  assert.equal(projectAtProgress(0,count),0);
  assert.equal(projectAtProgress(1,count),count-1);
  assert.ok(showcaseDistance(count,true)<showcaseDistance(count,false));
});
test("out-of-range and invalid progress is bounded",()=>{
  assert.equal(projectAtProgress(-1,2),0);
  assert.equal(projectAtProgress(2,2),1);
  assert.equal(projectAtProgress(NaN,2),0);
  assert.equal(progressForProject(-1,2),progressForProject(0,2));
  assert.equal(progressForProject(5,2),progressForProject(1,2));
});

test("static device timeline allocates equal scroll segments from initial frame without opening delay", () => {
  assert.equal("openingFraction" in showcaseMotion, false);
  assert.equal("closedAngle" in showcaseMotion, false);
  assert.equal(projectAtProgress(0, 2), 0);
  assert.equal(projectAtProgress(.49, 2), 0);
  assert.equal(projectAtProgress(.5, 2), 1);
  assert.equal(projectAtProgress(1, 2), 1);
});
