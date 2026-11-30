import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { absoluteUrl, canonicalUrl, normalizePath } from "../url";

describe("normalizePath", () => {
  it("normaliza raiz e entradas vazias", () => {
    assert.equal(normalizePath(""), "/");
    assert.equal(normalizePath("/"), "/");
    assert.equal(normalizePath("   "), "/");
  });

  it("garante barra inicial, remove barra final e colapsa barras duplicadas", () => {
    assert.equal(normalizePath("sobre"), "/sobre");
    assert.equal(normalizePath("/sobre/"), "/sobre");
    assert.equal(normalizePath("/servicos//software-sob-medida/"), "/servicos/software-sob-medida");
  });

  it("remove query string e fragmento", () => {
    assert.equal(normalizePath("/contato?utm_source=x#form"), "/contato");
    assert.equal(normalizePath("/?ref=1"), "/");
  });

  it("aceita URL absoluta do domínio preferencial", () => {
    assert.equal(normalizePath("https://sejafluxo.com/sobre/?a=1"), "/sobre");
  });

  it("rejeita outros hosts, protocol-relative, esquemas inseguros e travessia", () => {
    assert.throws(() => normalizePath("https://evil.example/sobre"));
    assert.throws(() => normalizePath("http://sejafluxo.com/sobre"));
    assert.throws(() => normalizePath("https://www.sejafluxo.com/sobre"));
    assert.throws(() => normalizePath("//evil.example/sobre"));
    assert.throws(() => normalizePath("javascript:alert(1)"));
    assert.throws(() => normalizePath("/servicos/../admin"));
    assert.throws(() => normalizePath("/a\\b"));
  });
});

describe("absoluteUrl / canonicalUrl", () => {
  it("gera HTTPS no domínio preferencial, com barra apenas na raiz", () => {
    assert.equal(absoluteUrl(), "https://sejafluxo.com/");
    assert.equal(absoluteUrl("/"), "https://sejafluxo.com/");
    assert.equal(absoluteUrl("/servicos/"), "https://sejafluxo.com/servicos");
    assert.equal(canonicalUrl("/contato?x=1"), "https://sejafluxo.com/contato");
  });
});
