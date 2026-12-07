import fs from 'node:fs';
const folder='docs/evidence/seo-release-readiness';const refs={};
for(const path of ['/','/servicos','/cases','/en','/en/services','/en/cases']){const html=await(await fetch('http://localhost:3000'+path)).text();refs[path]={scripts:[...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(x=>x[1]),styles:[...html.matchAll(/<link[^>]+href="([^"]+\.css[^\"]*)"/g)].map(x=>x[1]),htmlBytes:Buffer.byteLength(html)};}
fs.writeFileSync(folder+'/'+(process.env.FLUXO_PERF_STAGE||'baseline')+'-document-assets.json',JSON.stringify(refs,null,2));
