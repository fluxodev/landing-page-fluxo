import {test} from "node:test";
import assert from "node:assert/strict";
import {ANALYTICS_EVENTS, buildEventPayload, createAnalyticsClient, isAnalyticsConfigured, type AnalyticsConfig} from "../../lib/analytics/events";
import {getPublishedRoutes} from "../../lib/seo/routes";
import {getLocalizedStudies, getContactFormMessages} from "../../content/localized";
import {submitContact, validateContactFormClient} from "../../components/contact/submit-contact";
import {getLanguageTargets, getContactHref} from "../../lib/navigation";
import {buildRouteJsonLd} from "../../lib/seo/json-ld";
import {buildRouteMetadata, buildRobots, buildSitemapEntries} from "../../lib/seo/metadata";

const fixture: AnalyticsConfig = {measurementId: "G-UNITTEST", enabled: true, privacyApproved: true, manualEventsConfirmed: true,
  pages: getPublishedRoutes().map(({id,locale,path})=>({id,locale,path})), caseIds: getLocalizedStudies("pt-BR").map(item=>item.id)};
test("analytics never runs with missing ID, privacy, manual-event confirmation or runtime consent",()=>{
  for(const config of [{...fixture, measurementId:undefined},{...fixture,enabled:false},{...fixture,privacyApproved:false},{...fixture,manualEventsConfirmed:false}]){
    assert.equal(isAnalyticsConfigured(config),false);
    const events: unknown[]=[];const client=createAnalyticsClient(config,(...args)=>events.push(args));client.consent(true);
    assert.equal(client.event("page_view","/"),false);assert.equal(events.length,0);
  }
  const client=createAnalyticsClient(fixture,()=>assert.fail("no consent"));assert.equal(client.event("page_view","/"),false);
});
test("analytics de-duplicates page and case views while tracking SPA navigation and both locales",()=>{
  const calls: unknown[]=[];const client=createAnalyticsClient(fixture,(name,params)=>calls.push({name,params}));client.consent(true);
  assert.equal(client.event("page_view","/"),true);assert.equal(client.event("page_view","/"),false);
  assert.equal(client.event("page_view","/en/services"),true);assert.equal(client.event("page_view","/en/services"),false);
  assert.equal(client.event("case_view","/en/cases",{caseId:"korus"}),true);assert.equal(client.event("case_view","/en/cases",{caseId:"korus"}),false);
  assert.equal(client.event("case_view","/en/cases",{caseId:"not-a-case"}),false);
  client.consent(false);assert.equal(client.event("generate_lead","/en"),false);assert.equal(calls.length,3);
});
test("event payloads allow only canonical pages and non-personal IDs; no arbitrary strings, URLs or fields",()=>{
  const poisoned={serviceId:"name@example.invalid",caseId:"Private company",position:"phone",targetLocale:"mailto:private@example.invalid",name:"Personal name",email:"private@example.invalid",message:"Private text",url:"/?email=private@example.invalid"};
  const payload=buildEventPayload(fixture,"/en/services",poisoned as never)!;
  assert.deepEqual(payload,{page_id:"services",locale:"en",page_location:"https://sejafluxo.com/en/services",page_referrer:""});
  assert.equal(buildEventPayload(fixture,"/en?email=private@example.invalid"),undefined);
  assert.equal(buildEventPayload(fixture,"/unknown"),undefined);
  for(const name of ANALYTICS_EVENTS) assert.ok(name);
});
test("EN contact validation and every server failure use approved EN messages without server-text leakage",async()=>{
  const messages=getContactFormMessages("en");
  const input={name:"A",email:"invalid",phone:"12",message:"short"};
  const fields=validateContactFormClient(input,messages);assert.match(fields.name!,/Enter/);assert.match(fields.phone!,/area codes/);
  for(const [status,code] of [[422,"VALIDATION_ERROR"],[429,"RATE_LIMITED"],[502,"UPSTREAM_EMAIL_ERROR"],[503,"SERVICE_UNAVAILABLE"],[200,"SPAM_DETECTED"]] as const){
    const result=await submitContact(input,(async()=>new Response(JSON.stringify({ok:false,code,message:"Servidor em português",fieldErrors:{email:"Dados pessoais do servidor"}}),{status})) as typeof fetch,messages);
    assert.equal(result.state,"error");assert.doesNotMatch(JSON.stringify(result),/Servidor|Dados pessoais/);
  }
  for(const phone of ["+1 (212) 555-0123","+55 (19) 99999-8888"]){
    assert.deepEqual(validateContactFormClient({name:"Local fixture",email:"fixture@example.invalid",message:"Isolated fixture message.",phone},messages),{});
  }
});
test("language switch targets preserve known equivalents and exclude form parameters",()=>{
  assert.equal(getLanguageTargets("services","en")?.["#sites-institucionais"],"/en/services#sites-institucionais");
  assert.equal(getLanguageTargets("home","en")?.["#contato"],"/en#contact");
  assert.equal(getLanguageTargets("home","pt-BR")?.["#contact"],"/#contato");
  assert.equal(getLanguageTargets("home","en")?.["#email=person@example.invalid"],undefined);
  assert.equal(getContactHref("en","institutional-sites"),"/en?service=institutional-sites#contact");
  assert.equal(getContactHref("en","person@example.invalid"),"/en#contact");
});
test("metadata, alternates, six anchored services and entity relationships agree in both locales",()=>{
  for(const route of getPublishedRoutes()){
    const meta=JSON.parse(JSON.stringify(buildRouteMetadata(route.path)));
    assert.equal(meta.openGraph.locale,route.locale==="en"?"en_US":"pt_BR");
    assert.equal(Object.keys(meta.alternates.languages).length,3);assert.equal(meta.alternates.languages[route.locale],meta.alternates.canonical);
    const graph=JSON.parse(JSON.stringify(buildRouteJsonLd(route.path)))["@graph"];
    assert.equal(graph.filter((node:{"@type":string})=>node["@type"]==="Organization").length,1);
    assert.equal(new Set(graph.map((node:{"@id":string})=>node["@id"])).size,graph.length);
    const services=graph.filter((node:{"@type":string})=>node["@type"]==="Service");
    assert.equal(services.length,route.id==="services"?6:0);
    for(const service of services){assert.match(service.url,/#/);assert.equal(service.inLanguage,route.locale);assert.equal(service.provider["@id"],"https://sejafluxo.com/#organization");}
    assert.ok(!graph.some((node:{"@type":string})=>["FAQPage","Review","AggregateRating","LocalBusiness","Person"].includes(node["@type"])));
  }
});
test("development and hosting previews are noindex and omitted from discovery",()=>{
  const value=process.env.FLUXO_PREVIEW;
  try {process.env.FLUXO_PREVIEW="true";assert.deepEqual(buildSitemapEntries(),[]);assert.deepEqual(buildRouteMetadata("/").robots,{index:false,follow:false});assert.deepEqual(buildRobots(),{rules:{userAgent:"*",allow:"/",disallow:["/api/","/prototype/"]}});}
  finally {if(value===undefined)delete process.env.FLUXO_PREVIEW;else process.env.FLUXO_PREVIEW=value;}
});
