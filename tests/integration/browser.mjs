import path from "node:path";
import os from "node:os";
import fs from "node:fs";
import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {pathToFileURL} from "node:url";
import {getPublishedRoutes} from "../../lib/seo/routes.ts";
const root=process.cwd();
const runtime=path.join(os.homedir(),".cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules");
const imported=await import(pathToFileURL(createRequire(import.meta.url).resolve("playwright",{paths:[root,runtime]})).href);
const {chromium}=imported.default??imported;
const base=process.env.FLUXO_LOCAL_BASE_URL||"http://localhost:3000";
if(!/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(base))throw new Error("Local URL required");
const evidence=path.join(root,process.env.FLUXO_EVIDENCE_DIR||"docs/evidence/seo-integration");
const browser=await chromium.launch({headless:true,executablePath:process.env.FLUXO_CHROME_PATH||"/usr/bin/google-chrome"});
const errors=[],requests=[],results=process.env.FLUXO_BROWSER_INTERACTIONS_ONLY ? JSON.parse(fs.readFileSync(path.join(evidence,"browser.json"),"utf8")).results : [];
try{
 const context=await browser.newContext({reducedMotion:"reduce"});
 context.setDefaultTimeout(15000);
 await context.route("**/*",route=>{
  const host=new URL(route.request().url()).hostname;
  if(!["localhost","127.0.0.1"].includes(host)){requests.push(route.request().url());return route.abort();}
  return route.continue();
 });
 await context.addInitScript(()=>{window.__fluxoTestEvents=[];window.addEventListener("fluxo:analytics-event",event=>window.__fluxoTestEvents.push(event.detail));});
 for(const width of process.env.FLUXO_BROWSER_INTERACTIONS_ONLY?[]:[320,390,768,1440]){
  const page=await context.newPage();await page.setViewportSize({width,height:900});
  page.on("pageerror",error=>errors.push(error.message));
  for(const route of getPublishedRoutes()){
   const response=await page.goto(base+route.path,{waitUntil:"networkidle"});assert.equal(response.status(),200);
   await page.evaluate(()=>document.fonts.ready);
   await page.locator("main img").evaluateAll(images=>Promise.all(images.map(img=>{img.loading="eager";return img.decode();})));
   const overflow=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,offenders:[...document.querySelectorAll("main *")].filter(el=>el.getBoundingClientRect().right>innerWidth+2).slice(0,5).map(el=>el.className)}));
   assert.ok(overflow.scroll<=width+1,JSON.stringify({path:route.path,...overflow}));
   assert.equal(await page.locator("html").getAttribute("lang"),route.locale);
   assert.equal(await page.locator("h1").count(),1);assert.equal(await page.locator("form").count(),route.id==="home"?1:0);
   assert.equal(await page.locator(".mineral-language a").count(),2);
   if(route.id==="home")assert.equal(await page.locator(".flow-service-card").count(),6);
   if(route.id!=="cases")assert.equal(await page.locator(".flow-accordion__trigger").count(),route.id==="home"?4:14);
   const name=`${route.locale}-${route.id}-${width}`;
   await page.screenshot({path:path.join(evidence,`${name}.jpg`),fullPage:true,quality:78});
   if(width===390||width===1440)await page.screenshot({path:path.join(evidence,`${name}-fold.jpg`),quality:85});
   results.push({path:route.path,locale:route.locale,width,overflow:false,h1:await page.locator("h1").innerText(),forms:route.id==="home"?1:0});
  }
  await page.close();
  console.log(`Responsive ${width}: six routes PASS`);
 }
 const page=await context.newPage();await page.setViewportSize({width:390,height:900});page.on("pageerror",error=>errors.push(error.message));
 await page.goto(base+"/en",{waitUntil:"networkidle"});
 await page.locator('.flow-service-card[data-service-id="landing-pages"] a').click();
 await page.waitForURL(url=>url.pathname.replace(/\/$/, "")==="/en"&&url.searchParams.get("service")==="landing-pages"&&url.hash==="#contact");
 await page.waitForFunction(()=>document.querySelector('input[name="service"]')?.value==="landing-pages");
 await page.goto(base+"/en/services",{waitUntil:"networkidle"});
 const open=page.getByRole("button",{name:"Open menu",exact:true});await open.click();await page.keyboard.press("Escape");assert.equal(await open.getAttribute("aria-expanded"),"false");assert.equal(await open.evaluate(el=>el===document.activeElement),true);
 await open.click();await page.getByRole("navigation",{name:"Mobile navigation",exact:true}).getByRole("link",{name:"Cases",exact:true}).click();await page.waitForURL(url=>url.pathname==="/en/cases");
 await page.goto(base+"/en/cases#korus",{waitUntil:"networkidle"});await page.locator('.mineral-language a[lang="pt-BR"]').click();await page.waitForURL(url=>url.pathname==="/cases"&&url.hash==="#korus");
 await page.goto(base+"/en/services",{waitUntil:"networkidle"});
 const faq=page.locator(".flow-accordion__trigger");await faq.first().focus();await page.keyboard.press("ArrowDown");assert.equal(await faq.nth(1).evaluate(el=>el===document.activeElement),true);await page.keyboard.press("Enter");assert.equal(await faq.nth(1).getAttribute("aria-expanded"),"true");
 await page.locator('.services-page__nav a[href="#sites-institucionais"]').click();await page.waitForURL(url=>url.hash==="#sites-institucionais");
 await page.locator('#sites-institucionais a.mineral-button').click();
 await page.waitForURL(url=>url.pathname==="/en"&&url.hash==="#contact"&&url.searchParams.get("service")==="institutional-sites");
 await page.waitForFunction(()=>document.querySelector('input[name="service"]')?.value==="institutional-sites");
 assert.match(await page.locator("#contact-service").innerText(),/website/);
 await page.locator('.mineral-language a[lang="pt-BR"]').click();await page.waitForURL(url=>url.pathname==="/"&&url.hash==="#contato"&&url.search==="");
 console.log("Navigation, locale equivalence, anchors, FAQ keyboard and service preselection PASS");
 for(const locale of ["pt-BR","en"]){
  await page.goto(base+(locale==="en"?"/en#contact":"/#contato"),{waitUntil:"networkidle"});
  const submit=page.locator('button[type="submit"]');await submit.click();await page.locator("#contact-name-error").waitFor();
  assert.equal(await page.locator("#contact-name").evaluate(el=>el===document.activeElement),true);
  assert.match(await page.locator("#contact-name-error").innerText(),locale==="en"?/Enter/:/Informe/);
  let responseBody={ok:false,code:"RATE_LIMITED",message:"Servidor em português"};let status=429;let calls=0;
  await page.route("**/api/contact",async route=>{calls++;await new Promise(resolve=>setTimeout(resolve,120));await route.fulfill({status,contentType:"application/json",body:JSON.stringify(responseBody)});});
  const fill=async()=>{
   await page.locator("#contact-name").fill("Local QA fixture");await page.locator("#contact-email").fill("local-qa@example.invalid");await page.locator("#contact-phone").fill("+1 (212) 555-0123");await page.locator("#contact-message").fill("Isolated browser fixture. No real message is sent.");
  };
  await fill();
  for(const code of ["RATE_LIMITED","VALIDATION_ERROR","SERVICE_UNAVAILABLE","BARE_200","ACCEPTED"]){
   responseBody=code==="ACCEPTED"?{ok:true,code:"ACCEPTED",deliveryStatus:"accepted_by_provider"}:code==="BARE_200"?{ok:true,code:"ACCEPTED"}:{ok:false,code,message:"Servidor em português",...(code==="VALIDATION_ERROR"?{fieldErrors:{email:"Mensagem de servidor"}}:{})};
   status=code==="RATE_LIMITED"?429:code==="VALIDATION_ERROR"?422:code==="SERVICE_UNAVAILABLE"?503:200;
   const before=calls;
   await submit.evaluate(button=>{button.click();button.click();});
   await page.waitForFunction(()=>document.querySelector('form')?.getAttribute("aria-busy")==="false"&&document.querySelector('.mineral-form__status')?.textContent.trim());
   assert.equal(calls,before+1,"pending guard prevents duplicate POST");
   const message=await page.locator(".mineral-form__status").innerText();assert.doesNotMatch(message,/Servidor|Mensagem de servidor/);
   if(locale==="en")assert.doesNotMatch(message,/Recebemos|conseguimos|Verifique|tentativas/);
   if(code==="ACCEPTED"){assert.match(message,locale==="en"?/received your message/:/Recebemos sua mensagem/);assert.equal(await page.locator("#contact-name").inputValue(),"");}
   else {assert.ok((await page.locator("#contact-name").inputValue()).length>0);}
  }
  const events=await page.evaluate(()=>window.__fluxoTestEvents);assert.equal(events.filter(event=>event.name==="generate_lead").length,1);assert.equal(events.filter(event=>event.name==="form_start").length,1);
  assert.doesNotMatch(JSON.stringify(events),/example\.invalid|Local QA|212|Isolated browser/);
  assert.equal(await page.locator('script[src*="googletagmanager.com"]').count(),0);
  await page.unroute("**/api/contact");
 }
 console.log("PT/EN form validation, provider contract, errors, deduplication and lead events with mocks PASS");
 await page.emulateMedia({reducedMotion:"no-preference"});await page.goto(base+"/en",{waitUntil:"networkidle"});
 await page.waitForFunction(()=>document.documentElement.dataset.genesisDone==="true",undefined,{timeout:16000});
 await page.emulateMedia({reducedMotion:"reduce"});assert.ok(await page.locator("h1").isVisible());
 console.log("English Genesis completion and live reduced-motion toggle PASS");
 await page.close();
 const nativeContext=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:900}});
 const nativePage=await nativeContext.newPage();await nativePage.goto(base+"/en#contact");
 assert.equal(await nativePage.locator("form").getAttribute("method"),"post");
 assert.equal(await nativePage.locator("form").getAttribute("action"),"/api/contact");
 assert.ok(await nativePage.locator("form noscript p").isVisible());
 assert.match(await nativePage.locator("form noscript p").innerText(),/Enable JavaScript/);
 assert.equal(await nativePage.locator(".flow-accordion__answer").count(),4);
 await nativeContext.close();console.log("No-JS content and POST method prevent native form data in URLs PASS");
 assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);
 fs.writeFileSync(path.join(evidence,"browser.json"),JSON.stringify({results,errors,externalRequests:requests,keyboard:"PASS",forms:"PASS (intercepted mocks)",realEmails:0,analyticsRequests:0},null,2));
 console.log(JSON.stringify({scenarios:results.length,errors,externalRequests:requests.length,result:"PASS"}));
} finally {await browser.close();}
