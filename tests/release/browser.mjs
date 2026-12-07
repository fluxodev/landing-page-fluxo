import fs from 'node:fs';import path from 'node:path';import os from 'node:os';import assert from 'node:assert/strict';import {createRequire} from 'node:module';import {pathToFileURL} from 'node:url';
const require=createRequire(import.meta.url);const imported=await import(pathToFileURL(require.resolve('playwright',{paths:[process.cwd(),path.join(os.homedir(),'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules')]})).href);
const {chromium}=imported.default??imported;
const folder='docs/evidence/seo-release-readiness';const base=process.env.FLUXO_LOCAL_BASE_URL||'http://localhost:3000';if(!/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(base))throw Error('Local only');
const baseline=process.env.FLUXO_RELEASE_BASELINE==='true';const privacyOnly=process.env.FLUXO_RELEASE_PRIVACY_ONLY==='true';const browser=await chromium.launch({headless:true,executablePath:'/usr/bin/google-chrome'});const results=privacyOnly?JSON.parse(fs.readFileSync(folder+'/accessibility.json')).results.filter(r=>!r.privacy):[];const errors=[];const external=[];
try{
const context=await browser.newContext({reducedMotion:'reduce'});await context.route('**/*',r=>['localhost','127.0.0.1'].includes(new URL(r.request().url()).hostname)?r.continue():(external.push(r.request().url()),r.abort()));
for(const width of baseline?[390,1440]:privacyOnly?[]:[320,390,768,1440]){const page=await context.newPage();await page.setViewportSize({width,height:900});page.on('pageerror',e=>errors.push(e.message));for(const route of ['/','/servicos','/cases','/en','/en/services','/en/cases']){
await page.goto(base+route,{waitUntil:'networkidle'});await page.evaluate(()=>document.fonts.ready);
const key=(route==='/'?'home':route.slice(1).replaceAll('/','-'))+'-'+width;
await page.screenshot({path:`${folder}/${baseline?'baseline':'after'}-${key}-fold.jpg`,quality:80});
if(baseline)continue;
await page.addScriptTag({path:require.resolve('axe-core/axe.js')});const audit=await page.evaluate(()=>axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}}));
const result={route,width,overflow:await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),violations:audit.violations.map(({id,impact,help,helpUrl,nodes})=>({id,impact,help,helpUrl,nodes:nodes.map(({target,failureSummary})=>({target,failureSummary}))})),incomplete:audit.incomplete.map(({id,nodes})=>({id,count:nodes.length}))};results.push(result);fs.writeFileSync(`${folder}/accessibility.json`,JSON.stringify({browser:browser.version(),tool:'axe-core '+require('axe-core/package.json').version,results,errors,external},null,2));console.log(JSON.stringify({route,width,violations:result.violations.map(v=>[v.id,v.nodes.length]),overflow:result.overflow}));
}await page.close();}
if(!baseline){const page=await context.newPage();await page.setViewportSize({width:390,height:844});
for(const [route,label,reject,accept,close] of [['/','Privacidade e preferências','Recusar cookies opcionais','Aceitar cookies opcionais','Fechar preferências'],['/en','Privacy and preferences','Refuse optional cookies','Accept optional cookies','Close preferences']]){
await page.goto(base+route,{waitUntil:'networkidle'});const trigger=page.locator('footer').getByRole('button',{name:label});await trigger.click();await page.getByRole('dialog').waitFor();await page.getByRole('button',{name:reject,exact:true}).click();assert.equal(await page.evaluate(()=>JSON.parse(decodeURIComponent(document.cookie.split('; ').find(c=>c.startsWith('fluxo_privacy=')).split('=')[1])).analytics),false);
await page.keyboard.press('Escape');assert.equal(await trigger.evaluate(el=>el===document.activeElement),true);await trigger.click();await page.getByRole('button',{name:accept,exact:true}).click();assert.equal(await page.evaluate(()=>JSON.parse(decodeURIComponent(document.cookie.split('; ').find(c=>c.startsWith('fluxo_privacy=')).split('=')[1])).analytics),true);
await page.screenshot({path:`${folder}/privacy-${route==='/en'?'en':'pt'}.jpg`,quality:85});
await page.addScriptTag({path:require.resolve('axe-core/axe.js')});const modal=await page.evaluate(()=>axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}}));results.push({route,privacy:true,violations:modal.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))});
await page.getByRole('button',{name:close,exact:true}).click();await page.reload({waitUntil:'networkidle'});assert.equal(await page.evaluate(()=>JSON.parse(decodeURIComponent(document.cookie.split('; ').find(c=>c.startsWith('fluxo_privacy=')).split('=')[1])).analytics),true);
await trigger.click();await page.getByRole('button',{name:reject,exact:true}).click();await page.getByRole('button',{name:close,exact:true}).click();
assert.equal(await page.locator('script[src*="googletagmanager"]').count(),0);assert.equal((await context.cookies()).filter(c=>/^_ga/.test(c.name)).length,0);
}
await page.goto(base+'/en/services',{waitUntil:'networkidle'});await page.evaluate(()=>document.documentElement.style.fontSize='200%');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);await page.screenshot({path:`${folder}/text-200-en-services.jpg`,quality:80});
assert.equal(external.length,0);assert.equal(errors.length,0);
fs.writeFileSync(`${folder}/accessibility.json`,JSON.stringify({browser:browser.version(),tool:'axe-core '+require('axe-core/package.json').version,results,errors,external,privacy:'PASS',text200:'PASS'},null,2));
}
}finally{await browser.close();}
