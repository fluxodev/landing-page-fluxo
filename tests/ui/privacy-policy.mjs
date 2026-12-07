import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {privacyNotices} from '../../content/privacy.ts';
import {PRIVACY_VERSION,PRIVACY_MAX_AGE} from '../../lib/privacy/consent.ts';
const require=createRequire(import.meta.url);
const {chromium}=require(require.resolve('playwright',{paths:[process.cwd(),path.join(os.homedir(),'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules')]}));
const folder='docs/evidence/privacy-completion',base='http://localhost:3000';
const browser=await chromium.launch({headless:true,executablePath:'/usr/bin/google-chrome'});
const results=[],errors=[],requests=[];
try {
  for(const locale of ['pt-BR','en'])for(const width of [320,390,768,1440]){
    const context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'});
    await context.route('**/*',route=>{
      const url=route.request().url();if(/googletagmanager|google-analytics/.test(url))requests.push(url);
      return new URL(url).hostname==='localhost'&&route.request().method()!=='POST'?route.continue():route.abort();
    });
    await context.addCookies([{name:'fluxo_privacy',value:encodeURIComponent(JSON.stringify({v:2,analytics:true})),url:base,expires:Math.floor(Date.now()/1000)+PRIVACY_MAX_AGE}]);
    const page=await context.newPage();page.setDefaultTimeout(12000);page.on('pageerror',error=>errors.push(error.message));
    await page.goto(base+(locale==='en'?'/en':'/'));
    await page.locator('.fluxo-privacy-notification').waitFor();
    const selectors=['.fluxo-privacy-notification .fluxo-privacy-trigger','footer .fluxo-privacy-trigger','.mineral-form__privacy .fluxo-privacy-trigger'];
    for(const [index,selector] of selectors.entries()){
      if(index===1)await page.locator('.fluxo-privacy-notification .mineral-button').last().click();
      await page.locator(selector).click();const dialog=page.getByRole('dialog');await dialog.waitFor();
      assert.equal(await dialog.locator('details[open]').count(),1);assert.equal(await dialog.locator('details section').count(),12);
      const text=await dialog.innerText();assert.doesNotMatch(text,/PENDENTE|PENDING|draft|proposta para revisão/);
      for(const section of privacyNotices[locale].sections)assert.ok(text.includes(section.title));
      for(const value of ['66.086.348 MATHEUS PEREIRA DA SILVA','66.086.348/0001-51','fluxocompany0@gmail.com'])assert.ok(text.includes(value));
      assert.equal(await dialog.locator('a[href="mailto:fluxocompany0@gmail.com"]').count(),1);
      assert.equal(await dialog.locator('a[href="https://sejafluxo.com"]').count(),1);
      const metrics=await dialog.evaluate(node=>{
        const r=node.getBoundingClientRect(),s=node.querySelector('.fluxo-privacy__content');
        return {top:r.top,bottom:r.bottom,left:r.left,right:r.right,overflow:s.scrollWidth>s.clientWidth,scrolls:s.scrollHeight>s.clientHeight};
      });assert.ok(metrics.top>=0&&metrics.bottom<=900&&metrics.left>=0&&metrics.right<=width);assert.equal(metrics.overflow,false);assert.equal(metrics.scrolls,true);
      if(index===0)await page.screenshot({path:`${folder}/policy-${locale}-${width}-top.jpg`});
      await dialog.locator('.fluxo-privacy__content').evaluate(n=>n.scrollTop=n.scrollHeight);
      await page.waitForFunction(()=>{const n=document.querySelector('.fluxo-privacy__content');return n.scrollTop+n.clientHeight>=n.scrollHeight-2;});
      const close=dialog.getByRole('button',{name:locale==='en'?'Close preferences':'Fechar preferências',exact:true});
      assert.ok(await close.isVisible());assert.ok((await close.boundingBox()).y<150);assert.ok(await dialog.locator('a[href^="mailto:"]').isVisible());
      if(index===0)await page.screenshot({path:`${folder}/policy-${locale}-${width}-bottom.jpg`});
      if(index===1)await page.keyboard.press('Escape');else await close.click();
      await dialog.waitFor({state:'detached'});await page.waitForFunction(s=>document.querySelector(s)===document.activeElement,selector);
      assert.equal(JSON.parse(decodeURIComponent((await context.cookies()).find(x=>x.name==='fluxo_privacy').value)).v,index===0?2:PRIVACY_VERSION);
    }
    await page.locator('footer .fluxo-privacy-trigger').click();await page.getByRole('dialog').waitFor();await page.getByRole('button',{name:locale==='en'?'Accept optional cookies':'Aceitar cookies opcionais',exact:true}).click();
    let cookie=(await context.cookies()).find(x=>x.name==='fluxo_privacy');assert.deepEqual(JSON.parse(decodeURIComponent(cookie.value)),{v:PRIVACY_VERSION,analytics:true});assert.ok(Math.abs(cookie.expires-Date.now()/1000-PRIVACY_MAX_AGE)<3);
    await page.getByRole('button',{name:locale==='en'?'Refuse optional cookies':'Recusar cookies opcionais',exact:true}).click();
    cookie=(await context.cookies()).find(x=>x.name==='fluxo_privacy');assert.equal(JSON.parse(decodeURIComponent(cookie.value)).analytics,false);const expires=cookie.expires;
    await page.keyboard.press('Escape');await page.reload();await page.locator('footer .fluxo-privacy-trigger').waitFor();assert.equal(await page.locator('.fluxo-privacy-notification').count(),0);assert.equal((await context.cookies()).find(x=>x.name==='fluxo_privacy').expires,expires);
    await page.locator('footer .fluxo-privacy-trigger').click();await page.getByRole('dialog').waitFor();assert.equal(await page.locator('dialog details section').count(),12);await page.keyboard.press('Escape');
    results.push({locale,width,entrypoints:3,policySections:12,internalScroll:true,focusRestored:true,oldPreferenceRejected:true,acceptRevokePersist:'PASS'});console.log('PASS policy',locale,width);await context.close();
  }
  const context=await browser.newContext({viewport:{width:390,height:900},reducedMotion:'no-preference'});
  await context.route('**/*',r=>new URL(r.request().url()).hostname==='localhost'&&r.request().method()!=='POST'?r.continue():r.abort());
  await context.addInitScript(()=>{
    window.__privacyPremature=false;new MutationObserver(()=>{if(document.querySelector('.fluxo-privacy-notification')&&document.querySelector('.systema-genesis'))window.__privacyPremature=true;}).observe(document,{subtree:true,childList:true});
  });const page=await context.newPage();page.on('pageerror',error=>errors.push(error.message));await page.goto(base,{waitUntil:'domcontentloaded'});await page.locator('.fluxo-privacy-notification').waitFor({timeout:20000});assert.equal(await page.evaluate(()=>window.__privacyPremature),false);assert.equal(await page.locator('.systema-genesis').count(),0);results.push({check:'notice after actual natural Genesis completion',status:'PASS'});await context.close();
  assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);
} finally {fs.writeFileSync(`${folder}/browser.json`,JSON.stringify({results,errors,analyticsRequests:requests},null,2));await browser.close();}
