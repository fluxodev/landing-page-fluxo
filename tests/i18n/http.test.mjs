import assert from "node:assert/strict";
import {test} from "node:test";
import {getPublishedRoutes} from "../../lib/seo/routes.ts";
import {getPageFaq} from "../../content/selectors.ts";
const base=process.env.FLUXO_LOCAL_BASE_URL;
if(base && !/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(base))throw new Error("Local URL required");
const local=(name,fn)=>test(name,{skip:!base},fn);
const get=(path,options={})=>fetch(base+path,{redirect:"manual",...options});
const decode=value=>value.replaceAll("&amp;","&").replaceAll("&quot;",'"').replaceAll("&#x27;", "'");
const meta=(html,key)=>decode(html.match(new RegExp(`<meta (?:name|property)="${key}" content="([^"]*)"`,"i"))?.[1]??"");
const text=html=>decode(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,"").replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,"").replace(/<[^>]*>/g," ")).replace(/\s+/g," ");
local("six complete pages expose localized titles, descriptions, lang, own canonical and reciprocal alternates",async()=>{
 for(const route of getPublishedRoutes()){
  const response=await get(route.path);assert.equal(response.status,200,route.path);
  const html=await response.text();
  assert.match(html,new RegExp(`<html[^>]*lang="${route.locale}"`));
  assert.equal(decode(html.match(/<title>(.*?)<\/title>/)?.[1]??""),route.title);
  assert.equal(meta(html,"description"),route.description);
  assert.equal(meta(html,"og:title"),route.title);assert.equal(meta(html,"twitter:title"),route.title);
  assert.equal(meta(html,"og:locale"),route.locale==="en"?"en_US":"pt_BR");assert.equal(meta(html,"og:site_name"),"FLUXO");
  assert.equal(meta(html,"og:image"),"https://sejafluxo.com/og.png");assert.equal(meta(html,"twitter:card"),"summary_large_image");
  assert.equal(meta(html,"twitter:image"),"https://sejafluxo.com/twitter-card.png");
  assert.match(html,/<link rel="icon" href="\/favicon.ico"/);
  assert.match(html,/<link rel="apple-touch-icon" href="\/apple-touch-icon.png"/);
  assert.doesNotMatch(meta(html,"robots"),/noindex/);assert.doesNotMatch(html,/<meta name="keywords"/);
  const canonical=html.match(/<link rel="canonical" href="([^"]+)"/i)?.[1];assert.equal(new URL(canonical).href,"https://sejafluxo.com"+route.path);
  const versions=getPublishedRoutes().filter(item=>item.id===route.id);
  const alternates=new Map([...html.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/gi)].map(match=>[match[1],new URL(match[2]).href]));
  for(const version of versions)assert.equal(alternates.get(version.locale),"https://sejafluxo.com"+version.path);
  assert.equal(alternates.get("x-default"),"https://sejafluxo.com"+versions.find(item=>item.locale==="pt-BR").path);
  assert.equal((html.match(/<h1\b/g)??[]).length,1);
  assert.equal((html.match(/<form\b/g)??[]).length,route.id==="home"||route.id==="contact"?1:0);
  if(route.id==="home"){const form=html.match(/<form[^>]*>/)?.[0]??"";assert.match(form,/method="post"/);assert.match(form,/action="\/api\/contact"/);assert.ok(html.includes("<noscript>"));}
  if(route.locale==="en")assert.doesNotMatch(text(html),/Pular para o conteúdo|Perguntas frequentes|Conte sobre seu projeto|Módulos ilustrativos|Fluxos em acompanhamento|Tecnologia que simplifica o mercado imobiliário/);
 }
});
local("approved FAQ questions and complete answers are actual SSR HTML; drafts and dummy testimonials stay absent",async()=>{
 for(const route of getPublishedRoutes()){
  const response=await get(route.path);const html=await response.text();const visible=text(html);
  if(route.id!=="cases"){
   const items=getPageFaq(route.id,"published",route.locale);
   assert.equal(items.length,route.id==="home"?4:14);
   for(const item of items){assert.ok(visible.includes(item.question),item.id+" question");assert.ok(visible.includes(item.answer),item.id+" answer");}
  }
  assert.doesNotMatch(visible,/Documentação técnica e acompanhamento pós-implantação\.|Authorship and institutional contribution are under review/);
  assert.doesNotMatch(html,/<script[^>]*src="https:\/\/www\.googletagmanager/);
 }
});
local("one valid graph per page with stable organization, matching language and six anchored services only on Services",async()=>{
 for(const route of getPublishedRoutes()){
  const html=await (await get(route.path)).text();
  const scripts=[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];assert.equal(scripts.length,1);
  const graph=JSON.parse(scripts[0][1])["@graph"];
  assert.equal(new Set(graph.map(node=>node["@id"])).size,graph.length);
  assert.equal(graph.filter(node=>node["@type"]==="Organization").length,1);
  assert.equal(graph.find(node=>node["@id"].endsWith("#webpage")).inLanguage,route.locale);
  const services=graph.filter(node=>node["@type"]==="Service");assert.equal(services.length,route.id==="services"?6:0);
  for(const service of services){assert.ok(html.includes(`id="${service.url.split("#")[1]}"`));assert.equal(service.provider["@id"],"https://sejafluxo.com/#organization");}
  assert.ok(!graph.some(node=>["LocalBusiness","Person","Review","AggregateRating","FAQPage"].includes(node["@type"])));
 }
});
local("approved legacy migrations are single-hop 308s, including the exact contact fragment",async()=>{
 for(const [from,to] of [["/services","/servicos"],["/quote","/#contato"]]){
  const response=await get(from);assert.equal(response.status,308);assert.equal(response.headers.get("location"),to);
  assert.equal((await get(to.split("#")[0])).status,200);
 }
});
local("unavailable pages are real localized noindex 404s, without redirects or fake equivalents",async()=>{
 for(const path of ["/about-us","/fr","/fr/cases","/en/servicos","/sobre","/contato","/conteudos","/privacidade","/servicos/software-sob-medida","/cases/alfa-tabelas","/unknown","/en/unknown"]){
  const response=await get(path);assert.equal(response.status,404,path);assert.equal(response.headers.get("location"),null);
  const html=await response.text();assert.match(meta(html,"robots"),/noindex/);
  assert.match(html,new RegExp(`<html[^>]*lang="${path.startsWith("/en/")?"en":"pt-BR"}"`));
  assert.ok(text(html).includes(path.startsWith("/en/")?"Page not found.":"Página não encontrada."));
 }
});
local("locale is URL-driven; redundant PT prefix has one normalization and canonical never carries queries",async()=>{
 const response=await get("/",{headers:{"Accept-Language":"en-US,en;q=0.9",cookie:"NEXT_LOCALE=en"}});assert.equal(response.status,200);assert.equal(response.headers.get("location"),null);
 const prefixed=await get("/pt-BR/cases");assert.equal(prefixed.status,307);assert.equal(new URL(prefixed.headers.get("location"),base).pathname,"/cases");
 for(const path of ["/?service=landing-pages","/en?service=institutional-sites"]){
  const html=await (await get(path)).text();const canonical=html.match(/<link rel="canonical" href="([^"]+)"/i)?.[1];assert.ok(canonical && !canonical.includes("?"));
 }
});
local("sitemap contains exactly six canonical routes with reciprocal languages and no artificial dates",async()=>{
 const response=await get("/sitemap.xml");assert.equal(response.status,200);const xml=await response.text();
 assert.deepEqual([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(match=>match[1]),getPublishedRoutes().map(route=>"https://sejafluxo.com"+route.path));
 assert.equal((xml.match(/hreflang="x-default"/g)??[]).length,6);assert.doesNotMatch(xml,/<lastmod>|\/quote|\/about-us|\/conteudos|\/api\//);
 const robots=await get("/robots.txt");assert.equal(robots.status,200);const policy=await robots.text();assert.match(policy,/Sitemap: https:\/\/sejafluxo.com\/sitemap.xml/);assert.match(policy,/Allow: \//);assert.doesNotMatch(policy,/Disallow: \/servicos|GPTBot|Google-Extended/);
});
local("technical endpoints and official assets work without sending contact requests",async()=>{
 const response=await get("/api/contact");assert.equal(response.status,405);assert.equal(response.headers.get("allow"),"POST");
 for(const path of ["/brand/02-Logo-horizontal-colorida.png","/og","/og.png","/twitter-card.png","/favicon.ico","/icon-192.png","/icon-512.png","/apple-touch-icon.png"]){const response=await get(path);assert.equal(response.status,200,path);assert.match(response.headers.get("content-type"),/image\//);assert.ok((await response.arrayBuffer()).byteLength>500);}
});
