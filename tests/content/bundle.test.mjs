import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import {test} from "node:test";
import {services} from "../../content/services.ts";
import {faqItems} from "../../content/faq.ts";
function files(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(item=>item.isDirectory()?files(path.join(dir,item.name)):item.name.endsWith(".js")?[path.join(dir,item.name)]:[]);}
test("production browser chunks exclude unapproved commercial clauses and unused candidate translations",()=>{
 assert.ok(fs.existsSync(".next/BUILD_ID"),"Build production first");
 const pending=services.flatMap(service=>["problems","applications","deliverables"].flatMap(field=>service[field].filter(line=>["pending","conditional","proposed"].includes(line.status)).flatMap(line=>[line.text,service.translations?.en?.[field]?.[line.id]]))).filter(Boolean);
 const candidates=faqItems.flatMap(item=>[...(item.status==="proposed"?[item.question,item.answer]:[]),...(item.translations?.en?.status!=="approved"?[item.translations?.en?.question,item.translations?.en?.answer]:[])]).filter(Boolean);
 const forbidden=[...pending,...candidates];
 for(const file of files(".next/static")){
  const source=fs.readFileSync(file,"utf8").replace(/\\u([0-9a-fA-F]{4})/g,(_,hex)=>String.fromCharCode(parseInt(hex,16)));
  for(const text of forbidden)assert.ok(!source.includes(text),`Unapproved text shipped in ${file}`);
 }
});
