import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {PRIVACY_VERSION} from '../../lib/privacy/consent.ts';
import {getServices,getPageFaq} from '../../content/selectors.ts';
const require=createRequire(import.meta.url);
const {chromium}=require(require.resolve('playwright',{paths:[process.cwd(),path.join(os.homedir(),'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules')]}));
const browser=await chromium.launch({headless:true,executablePath:'/usr/bin/google-chrome'});
const folder='docs/evidence/ui-refinement';
const before=JSON.parse(fs.readFileSync(`${folder}/content-before.json`));
const followup=process.env.FLUXO_UI_FOLLOWUP==='true';
const results=followup?JSON.parse(fs.readFileSync(`${folder}/browser.json`)).results.filter(r=>r.check.startsWith('responsive/')||r.check.startsWith('six URLs')):[];
const errors=[];const analytics=[];
const origin='http://localhost:3000';
const preference=()=>({name:'fluxo_privacy',value:encodeURIComponent(JSON.stringify({v:PRIVACY_VERSION,analytics:false})),url:origin,sameSite:'Lax',expires:Math.floor(Date.now()/1000)+15552000});
async function context(options={}) {
  const c=await browser.newContext(options);
  c.on('page',p=>{p.on('pageerror',e=>errors.push(e.message));});
  await c.route('**/*',r=>{const u=r.request().url();if(/google-analytics|googletagmanager/.test(u))analytics.push(u);return new URL(u).hostname==='localhost'?r.continue():r.abort();});
  return c;
}
function normalized(s){return s.replaceAll(/\s+/g,' ').trim();}
try {
  if(!followup)for(const width of [320,390,768,1440])for(const route of ['/','/servicos','/cases','/en','/en/services','/en/cases']){
    const c=await context({viewport:{width,height:900},reducedMotion:'reduce'});const page=await c.newPage();
    await page.goto(origin+route);await page.locator('.fluxo-privacy-notification').waitFor();
    const metrics=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,focused:document.activeElement.tagName,notice:(()=>{const n=document.querySelector('.fluxo-privacy-notification'),r=n.getBoundingClientRect();return {x:r.x,right:r.right,bottom:r.bottom,width:r.width,buttons:[...n.querySelectorAll('.mineral-button')].map(b=>b.getBoundingClientRect().height)};})(),top:document.querySelector('.services-page')?.getBoundingClientRect().y}));
    assert.equal(metrics.overflow,false,`${route}/${width}: overflow`);assert.ok(metrics.notice.x>=0 && metrics.notice.right<=width && metrics.notice.bottom<=900);assert.ok(metrics.notice.buttons.every(h=>h>=48));
    if(route.includes('serv')){
      assert.equal(metrics.top,0);const locale=route.startsWith('/en')?'en':'pt-BR';
      assert.equal(await page.locator('article[data-service-id]').count(),6);assert.equal(await page.locator('.flow-accordion__item').count(),14);
      for(const service of getServices('published',locale)){
        const article=page.locator(`[data-service-id="${service.id}"]`);assert.equal(await article.getAttribute('id'),service.slug);
        const text=normalized(await article.textContent());
        for(const value of [service.name,service.summary,service.audience,...service.description,...service.problems.map(x=>x.text),...service.applications.map(x=>x.text),...service.deliverables.map(x=>x.text)])assert.ok(text.includes(normalized(value)),`${route}: missing service text ${value}`);
        assert.equal(await article.locator('a[href*="service="]').count(),1);
      }
      for(const faq of getPageFaq('services','published',locale)){assert.ok((await page.locator('main').textContent()).includes(faq.answer));}
      const current=await page.evaluate(()=>({jsonld:[...document.querySelectorAll('script[type="application/ld+json"]')].map(n=>JSON.parse(n.textContent)),meta:[...document.querySelectorAll('head meta,head link[rel="canonical"],head link[rel="alternate"]')].map(n=>n.outerHTML)}));
      const approved=JSON.parse(JSON.stringify(before[route].jsonld).replaceAll('formulário da homepage','formulário na página inicial do nosso site').replaceAll('contact form on the homepage','contact form on our home page'));
      assert.deepEqual(current.jsonld,approved);assert.deepEqual(current.meta,before[route].meta);
      if(width===390||width===1440)await page.screenshot({path:`${folder}/notification-${locale}-${width}.jpg`});
    }
    assert.equal((await c.cookies()).some(x=>x.name==='fluxo_privacy'),false);
    const grant=route==='/en/services';
    await page.locator('.fluxo-privacy-notification .mineral-button').nth(grant?0:1).click();
    await page.locator('.fluxo-privacy-notification').waitFor({state:'detached'});
    const cookie=(await c.cookies()).find(x=>x.name==='fluxo_privacy');assert.ok(cookie);assert.equal(cookie.path,'/');assert.equal(cookie.sameSite,'Lax');assert.equal(cookie.secure,false);assert.ok(Math.abs(cookie.expires-Date.now()/1000-15552000)<3);assert.deepEqual(JSON.parse(decodeURIComponent(cookie.value)),{v:PRIVACY_VERSION,analytics:grant});
    if(route.includes('serv')){
      await page.screenshot({path:`${folder}/after-${route.startsWith('/en')?'en':'pt'}-services-${width}.jpg`,fullPage:true});
      if(width===390||width===1440)await page.screenshot({path:`${folder}/after-${route.startsWith('/en')?'en':'pt'}-services-${width}-fold.jpg`});
      if(width===1440&&route==='/servicos')for(const id of ['engenharia-de-software','presenca-digital'])await page.locator(`#${id}`).screenshot({path:`${folder}/after-${id}-${width}.jpg`});
      const summary=page.locator('.services-page__details summary').first();await summary.focus();await page.keyboard.press('Enter');assert.equal(await summary.evaluate(n=>n.parentElement.open),true);
    }
    await page.reload();await page.locator('footer .fluxo-privacy-trigger').waitFor();assert.equal(await page.locator('.fluxo-privacy-notification').count(),0);assert.equal((await c.cookies()).find(x=>x.name==='fluxo_privacy').expires,cookie.expires);
    results.push({check:'responsive/direct routes/persistence',route,width,...metrics});await c.close();console.log('PASS',route,width);
  }
  // One explicit choice shared across every URL and language, with no sliding expiry.
  if(!followup){
    const c=await context({reducedMotion:'reduce'});await c.addCookies([preference()]);const page=await c.newPage();let expiry;
    for(const route of ['/servicos','/en/services','/en/cases','/cases','/#contato','/en#contact']){await page.goto(origin+route);await page.locator('footer .fluxo-privacy-trigger').waitFor();assert.equal(await page.locator('.fluxo-privacy-notification').count(),0);const cookie=(await c.cookies()).find(x=>x.name==='fluxo_privacy');expiry??=cookie.expires;assert.equal(cookie.expires,expiry);}
    await page.goto(origin+'/servicos');await page.locator('.mineral-language a[lang="en"]').click();await page.waitForURL(origin+'/en/services');assert.equal(await page.locator('.fluxo-privacy-notification').count(),0);
    await page.locator('footer .fluxo-privacy-trigger').click();await page.getByRole('dialog').waitFor();await page.getByRole('button',{name:'Accept optional cookies',exact:true}).click();
    await c.addCookies([{name:'_ga',value:'test',url:origin},{name:'_ga_TEST',value:'test',url:origin},{name:'essential_test',value:'preserve',url:origin}]);
    await page.getByRole('button',{name:'Refuse optional cookies',exact:true}).click();let cookies=await c.cookies();assert.equal(cookies.some(x=>/^_ga/.test(x.name)),false);assert.equal(cookies.find(x=>x.name==='essential_test').value,'preserve');assert.equal(JSON.parse(decodeURIComponent(cookies.find(x=>x.name==='fluxo_privacy').value)).analytics,false);
    await page.keyboard.press('Escape');assert.equal(await page.locator('dialog[open]').count(),0);
    results.push({check:'six URLs / PT-EN navigation / accept then revoke / analytics cookie scope',status:'PASS'});await c.close();
  }
  // Old LocalStorage has no verifiable timestamp and cannot silently migrate.
  for(const scenario of ['legacy','expired','version','malformed']){
    const c=await context({reducedMotion:'reduce',viewport:{width:390,height:900}});
    if(scenario==='legacy')await c.addInitScript(()=>{if(location.hostname==='localhost')localStorage.setItem('fluxo:privacy:v1',JSON.stringify({v:1,analytics:true}));});
    if(scenario==='version')await c.addCookies([{...preference(),value:encodeURIComponent(JSON.stringify({v:1,analytics:true}))}]);
    if(scenario==='malformed')await c.addCookies([{...preference(),value:'%broken'}]);
    if(scenario==='expired')await c.addCookies([{...preference(),expires:Math.floor(Date.now()/1000)-1}]);
    const page=await c.newPage();await page.goto(origin+'/servicos');await page.locator('.fluxo-privacy-notification').waitFor();assert.equal(await page.evaluate(()=>localStorage.getItem('fluxo:privacy:v1')),null);
    await page.getByRole('button',{name:'Política de privacidade',exact:true}).click();await page.getByRole('dialog').waitFor();assert.equal(await page.locator('dialog details[open]').count(),1);await page.keyboard.press('Escape');await page.locator('.fluxo-privacy-notification').waitFor();
    assert.equal((await c.cookies()).filter(x=>x.name==='fluxo_privacy'&&x.value.startsWith(encodeURIComponent(`{"v":${PRIVACY_VERSION},`))).length,0);
    if(scenario==='legacy') {await page.getByRole('button',{name:'Abrir menu'}).click();await page.locator('.fluxo-privacy-notification').waitFor({state:'detached'});await page.keyboard.press('Escape');await page.locator('.fluxo-privacy-notification').waitFor();}
    results.push({check:scenario,status:'PASS'});await c.close();
  }
  {
    const c=await context({reducedMotion:'reduce'});await c.addCookies([preference()]);const page=await c.newPage();await page.goto(origin+'/servicos');await page.locator('footer .fluxo-privacy-trigger').waitFor();
    await c.clearCookies({name:'fluxo_privacy'});await page.evaluate(()=>window.dispatchEvent(new Event('focus')));await page.locator('.fluxo-privacy-notification').waitFor();
    results.push({check:'expiry while page is open, refreshed on interaction/focus',status:'PASS'});await c.close();
  }
  for(const [name,route,reduced,skip,unsupported] of [['natural-pt','/',false,false,false],['natural-en','/en',false,false,false],['reduced','/',true,false,false],['escape','/',false,true,false],['anchor','/#contato',false,false,false],['unsupported','/en',false,false,true]]){
    const c=await context({viewport:{width:390,height:900},reducedMotion:reduced?'reduce':'no-preference'});
    await c.addInitScript(({unsupported})=>{
      if(unsupported)HTMLCanvasElement.prototype.getContext=()=>null;
      window.__noticeSamples=[];
      const observer=new MutationObserver(()=>{
        const n=document.querySelector('.fluxo-privacy-notification');window.__noticeSamples.push({at:performance.now(),notice:!!n,overlay:!!document.querySelector('.systema-genesis'),stage:document.documentElement.dataset.genesisStage,done:document.documentElement.dataset.genesisDone});
      });observer.observe(document,{subtree:true,childList:true,attributes:true,attributeFilter:['data-genesis-stage','data-genesis-done']});
    },{unsupported});
    const page=await c.newPage();await page.goto(origin+route,{waitUntil:'domcontentloaded'});if(skip){await page.locator('.systema-genesis[data-active="true"]').waitFor();await page.keyboard.press('Escape');}
    await page.locator('.fluxo-privacy-notification').waitFor({timeout:20000});
    const samples=await page.evaluate(()=>window.__noticeSamples);assert.ok(samples.some(x=>x.notice));assert.equal(samples.some(x=>x.notice&&(x.overlay||x.done!=='true')),false,`${name}: premature notice`);
    await page.screenshot({path:`${folder}/genesis-${name}.jpg`});results.push({check:`Genesis ${name}`,firstNotice:samples.find(x=>x.notice),status:'PASS'});console.log('PASS Genesis',name);await c.close();
  }
  // No-JS preserves the six services, all details and the 14 FAQs in rendered HTML.
  const c=await context({javaScriptEnabled:false});const page=await c.newPage();await page.goto(origin+'/servicos');assert.equal(await page.locator('article[data-service-id]').count(),6);assert.equal(await page.locator('.flow-accordion__item').count(),14);assert.ok((await page.locator('.services-page__expanded').allTextContents()).every(x=>x.length>100));results.push({check:'SSR content without JavaScript',status:'PASS'});await c.close();
  assert.deepEqual(errors,[]);assert.deepEqual(analytics,[]);
} finally {fs.writeFileSync(`${folder}/browser.json`,JSON.stringify({results,errors,analytics},null,2));await browser.close();}
