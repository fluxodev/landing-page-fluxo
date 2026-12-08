import assert from "node:assert/strict";
import {test} from "node:test";
import fs from "node:fs";
import {SERVICE_IDS, type ContentStatus} from "../types";
import {services} from "../services";
import {faqItems, faqPlacements} from "../faq";
import {getServices, getFaq, getPageFaq, toQuestionAnswers} from "../selectors";
import {getServicesPageCopy, getHomeOfferProposal, servicesPageCopy} from "../services-page";
import {getContentTranslation, getUiMessages} from "../localization";
import {getLocalizedStudies, getLocalizedMetrics, getContactFormMessages, getLocalizedContactSolutions} from "../localized";
import {caseStudies} from "../cases-stage01";
import {projects} from "../projects";
import {companyExperiences, impactMetrics} from "../company-experiences";
import {acceleration, getContactSolutions} from "../home-sections";
import {hero, systemaGenesis} from "../site";

const baseline=JSON.parse(fs.readFileSync("docs/evidence/seo-integration/content-before.json","utf8"));
test("six canonical groups retain IDs, slugs and legacy mapping; approved cards derive from this catalog",()=>{
  assert.deepEqual(services.map(service=>service.id), [...SERVICE_IDS]);
  for(const [index,service] of services.entries()){
    const before=baseline.services.services[index];
    for(const key of ["id","slug","offering","groupLabel","homeItemIds"] as const) assert.deepEqual(service[key],before[key]);
    assert.equal(service.status,"approved");
  }
  assert.deepEqual(acceleration.items.map(item=>item.id),[...SERVICE_IDS]);
  assert.deepEqual(acceleration.items.map(item=>item.title),["Software sob medida","Integrações e automação","Aplicativos e produtos digitais","Manutenção e evolução","Sites institucionais","Landing pages"]);
});
test("approved PT and EN services publish together, while pending deliverables stay blocked",()=>{
  for(const locale of ["pt-BR","en"] as const){
    const items=getServices("published",locale);
    assert.deepEqual(items.map(service=>service.id),[...SERVICE_IDS]);
    assert.ok(getServicesPageCopy(locale,"published"));
    assert.ok(items.every(service=>service.summary && service.audience && service.description.length && service.applications.length));
    assert.equal(getHomeOfferProposal("published",locale)?.items.length,6);
    assert.ok(!items.some(service=>service.deliverables.some(line=>line.id==="cs-del-docs-support")));
  }
  assert.equal(services[0].deliverables.find(line=>line.id==="cs-del-docs-support")?.status,"pending");
});
test("missing, empty and unapproved EN translations never fallback to PT",()=>{
  const service=services[0];const translation=service.translations!.en!;
  try {
    translation.status="proposed";
    assert.ok(!getServices("published","en").some(item=>item.id===service.id));
    translation.status="approved";
    delete service.translations!.en;
    assert.ok(!getServices("published","en").some(item=>item.id===service.id));
    service.translations!.en=translation;
    const summary=translation.summary;
    try {translation.summary="";assert.ok(!getServices("published","en").some(item=>item.id===service.id));}
    finally {translation.summary=summary;}
    const saved=translation.problems[service.problems[0].id];
    try {delete translation.problems[service.problems[0].id];assert.ok(!getServices("published","en").some(item=>item.id===service.id));}
    finally {translation.problems[service.problems[0].id]=saved;}
  } finally {translation.status="approved";service.translations!.en=translation;}
  assert.deepEqual(Object.keys(getUiMessages("en")),["navigation"]);
});
test("four home and fourteen service FAQs publish from one disjoint source in both languages",()=>{
  assert.equal(new Set([...faqPlacements.home,...faqPlacements.services]).size,18);
  for(const locale of ["pt-BR","en"] as const){
    assert.equal(getPageFaq("home","published",locale).length,4);
    const items=getPageFaq("services","published",locale);
    assert.equal(items.length,14);
    assert.equal(toQuestionAnswers(items).length,14);
    assert.ok(items.every(item=>item.status==="approved" && item.question && item.answer));
  }
  const ip=faqItems.find(item=>item.id==="faq-intellectual-property")!;
  assert.match(ip.answer,/prioriza a entrega/);
  assert.match(ip.answer,/definidas individualmente em contrato/);
});
test("all four editorial states keep their gates after selective approval",()=>{
  const faq=faqItems.find(item=>item.id==="faq-service-area")!;const status=faq.status;
  try {for(const next of ["approved","proposed","pending","conditional"] as ContentStatus[]){
    faq.status=next;
    for(const locale of ["pt-BR","en"] as const){
      assert.equal(getFaq("preview",{ids:[faq.id]},locale).length,next==="approved"||next==="proposed"?1:0);
      assert.equal(getFaq("published",{ids:[faq.id]},locale).length,next==="approved"?1:0);
    }
  }}finally{faq.status=status;}
  assert.ok(faqItems.some(item=>item.status==="proposed"));
});
test("canonical case narratives, permissions, images, all 12 case KPIs and 3 home metrics remain byte-equivalent as data",()=>{
  assert.deepEqual(systemaGenesis,baseline.site.systemaGenesis);
  assert.deepEqual(caseStudies,baseline["cases-stage01"].caseStudies);
  assert.deepEqual(projects,baseline.projects.projects);
  assert.deepEqual(companyExperiences,baseline["company-experiences"].companyExperiences);
  assert.deepEqual(impactMetrics,baseline["company-experiences"].impactMetrics);
  for(const locale of ["pt-BR","en"] as const){
    const studies=getLocalizedStudies(locale);
    for(const [index,study] of studies.entries()){
      assert.deepEqual(study.benefits.map(({id,value,prefix,suffix,icon,featured})=>({id,value,prefix,suffix,icon,featured})),caseStudies[index].benefits.map(({id,value,prefix,suffix,icon,featured})=>({id,value,prefix,suffix,icon,featured})));
      assert.equal(study.image?.src,caseStudies[index].image?.src);
    }
    assert.deepEqual(getLocalizedMetrics(locale).map(({value,prefix,suffix,unit})=>({value,prefix,suffix,unit})),impactMetrics.map(({value,prefix,suffix,unit})=>({value,prefix,suffix,unit})));
  }
  assert.equal(hero.headline,baseline.site.hero.headline);
});
test("EN translations contain only metric labels and preserve case structure without permissions or inferred stack",()=>{
  const text=getContentTranslation("en")!;
  assert.equal(text.status,"approved");
  for(const study of caseStudies){
    const translated=text.cases.items[study.id as keyof typeof text.cases.items];
    assert.deepEqual(Object.keys(translated.metrics).sort(),study.benefits.map(metric=>metric.id).sort());
    assert.equal(translated.narrative.length,study.narrative.length);
    assert.ok(!("authorization" in translated));assert.ok(!("technologies" in translated));
    for(const value of Object.values(translated.metrics)) assert.deepEqual(Object.keys(value).sort(),["description","title"]);
  }
});
test("nine contact choices keep API values across locales; messages are localized and no new guarantees appear",()=>{
  assert.equal(getContactSolutions().length,9);
  assert.deepEqual(getLocalizedContactSolutions("en").map(item=>item.value),getContactSolutions().map(item=>item.value));
  assert.match(getContactFormMessages("en").success,/received your message/);
  assert.doesNotMatch(JSON.stringify({services,page:servicesPageCopy}),/R\$\s*\d|MVP em \d+ dias|sem paralisar|sem interromper|segurança absoluta|escalabilidade ilimitada|conversões garantidas/i);
});
