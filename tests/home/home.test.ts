import { test } from "node:test";
import assert from "node:assert/strict";
import { submitContact } from "../../components/contact/submit-contact";
import { acceleration, getHomeCases, getHomeReviews } from "../../content/home-sections";
import { visibleSection } from "../../content/selectors";
import { projects } from "../../content/projects";
const input = { name: "Teste local", email: "teste@example.invalid", message: "Mensagem de teste isolado." };
const mock = (status: number, data: unknown) => (async () => new Response(JSON.stringify(data), {status, headers:{"Content-Type":"application/json"}})) as typeof fetch;
test("UI only accepts the full provider contract and sends the existing payload", async () => {
  const result = await submitContact(input, (async (url, init) => {
    assert.equal(url, "/api/contact"); assert.equal(init?.method, "POST"); assert.deepEqual(JSON.parse(String(init?.body)), input);
    return new Response(JSON.stringify({ok:true,code:"ACCEPTED",deliveryStatus:"accepted_by_provider"}));
  }) as typeof fetch);
  assert.equal(result.state,"success");
});
for (const [name, status, payload] of [
  ["bare 200",200,{}], ["unconfirmed 200",200,{ok:true,code:"ACCEPTED"}],
  ["HTTP error despite success payload",502,{ok:true,code:"ACCEPTED",deliveryStatus:"accepted_by_provider"}],
  ["rate limit",429,{ok:false,code:"RATE_LIMITED",message:"Aguarde antes de tentar novamente."}],
  ["provider failure",502,{ok:false,code:"UPSTREAM_EMAIL_ERROR",message:"Não foi possível enviar."}],
] as const) test(name, async () => assert.equal((await submitContact(input,mock(status,payload))).state,"error"));
test("422 preserves field association without forwarding arbitrary server text", async () => {
  const result = await submitContact(input,mock(422,{ok:false,code:"VALIDATION_ERROR",message:"Revise os campos.",fieldErrors:{email:"Confira o e-mail."}}));
  assert.equal(result.state,"error"); if(result.state==="error") assert.equal(result.fieldErrors?.email,"Verifique os campos destacados e tente novamente.");
});
test("network failure is not success", async () => assert.equal((await submitContact(input,(async()=>{throw new Error("offline")}) as typeof fetch)).state,"error"));
test("invalid JSON is not success", async () => assert.equal((await submitContact(input,(async()=>new Response("not json")) as typeof fetch)).state,"error"));
test("approved solutions appear in production",()=>{assert.equal(visibleSection(acceleration)?.items.length,6);assert.equal(visibleSection(acceleration,"preview")?.items.length,6);});
test("pending case authorization is never weakened by the homepage",()=>{
  assert.deepEqual(getHomeCases(projects,"published").map(p=>p.id),["alfa-tabelas"]);
  assert.deepEqual(getHomeCases([{...projects[0],authorization:{state:"pending",pendingDecision:"aguarda"}}],"preview"),[]);
});
test("reviews require explicit evidence, even in preview",()=>{
 const review={id:"test",status:"approved" as const,quote:"Fixture",author:"Fixture",role:"Fixture",company:"Fixture"};
 assert.deepEqual(getHomeReviews("preview",[review]),[]);
 assert.deepEqual(getHomeReviews("published",[{...review,authorization:{state:"authorized",evidence:" "}}]),[]);
 assert.equal(getHomeReviews("published",[{...review,authorization:{state:"authorized",evidence:"fixture consent"}}]).length,1);
});
