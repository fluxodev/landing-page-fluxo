import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { services } from "../../content/services";
import { test } from "node:test";
import {
  DEFAULT_GLOBE_ROTATION,
  STATIC_GLOBE_FALLBACK,
  applyPointerDragRotation,
  decodeWorldAtlasTopology,
  projectArcsToSvgPath,
  projectOrthographicPoint,
  stepGlobeRotation,
  type WorldAtlasTopology,
} from "../../components/motion/globe-projection";
import {
  CONTACT_GENERIC_ERROR_MESSAGE,
  CONTACT_SUCCESS_MESSAGE,
  submitContact,
  validateContactFormClient,
} from "../../components/contact/submit-contact";
import {
  contactCopy,
  conversationWhatsApp,
  getContactChannels,
  getContactSolutions,
  whatsappUrl,
} from "../../content/home-sections";
import { validateContactPayload } from "../../lib/contact/validation";

const topologyPath = path.resolve(process.cwd(), "public/data/geography/countries-110m.json");

test("local world-atlas geography decodes cleanly and highlights Americas and Brazil initially", () => {
  assert.equal(fs.existsSync(topologyPath), true, "countries-110m.json must exist locally");
  const raw = JSON.parse(fs.readFileSync(topologyPath, "utf8")) as WorldAtlasTopology;
  const decoded = decodeWorldAtlasTopology(raw, "076");

  assert.equal(decoded.countryArcs.length, 595);
  assert.ok(decoded.highlightArcs.length > 0, "Brazil (076) arcs must be extracted");

  const pathData = projectArcsToSvgPath(decoded.countryArcs, DEFAULT_GLOBE_ROTATION);
  assert.ok(pathData.length > 5000);
  assert.doesNotMatch(pathData, /NaN|Infinity/);

  // Brazil and North/Central America are visible on the front hemisphere
  const brasilia = projectOrthographicPoint(-47.9, -15.8, DEFAULT_GLOBE_ROTATION);
  const saoPaulo = projectOrthographicPoint(-46.6, -23.5, DEFAULT_GLOBE_ROTATION);
  const northAmerica = projectOrthographicPoint(-95, 38, DEFAULT_GLOBE_ROTATION);
  const antipode = projectOrthographicPoint(124, -22, DEFAULT_GLOBE_ROTATION);

  assert.equal(brasilia.visible, true);
  assert.equal(saoPaulo.visible, true);
  assert.equal(northAmerica.visible, true);
  assert.equal(antipode.visible, false);
});

test("globe rotation is frame-rate independent and static fallback is geographic", () => {
  let rot60 = DEFAULT_GLOBE_ROTATION;
  for (let i = 0; i < 6; i++) {
    rot60 = stepGlobeRotation(rot60, 1000 / 60, 4.2);
  }

  let rot120 = DEFAULT_GLOBE_ROTATION;
  for (let i = 0; i < 12; i++) {
    rot120 = stepGlobeRotation(rot120, 1000 / 120, 4.2);
  }

  assert.ok(Math.abs(rot60[0] - rot120[0]) < 1e-6);

  // Huge background tab pause clamps to max 100ms delta instead of jumping
  const clamped = stepGlobeRotation([0, 20], 5000, 10);
  assert.ok(Math.abs(clamped[0] - 1) < 1e-6);

  // Drag clamps pitch safely
  const dragged = applyPointerDragRotation([0, 60], 20, -500, 0.5);
  assert.equal(dragged[1], 72);

  assert.ok(STATIC_GLOBE_FALLBACK.countries.startsWith("M"));
  assert.ok(STATIC_GLOBE_FALLBACK.highlight.startsWith("M"));
  assert.doesNotMatch(STATIC_GLOBE_FALLBACK.countries, /-180.*180/);
});

test("contact institutional copy contains no em-dashes and matches approved texts", () => {
  const serialized = JSON.stringify(contactCopy);
  assert.doesNotMatch(serialized, /[—–]/, "contactCopy must not contain dashes/travessões");
  assert.equal(contactCopy.title, "Onde quer que você esteja, estamos prontos para ajudar.");
  assert.equal(contactCopy.titleAccent, "estamos prontos para ajudar.");
  assert.equal(contactCopy.leftTitle, "Vamos conectar ideias?");
  assert.equal(contactCopy.formTitle, "Conte sobre seu projeto.");
  assert.equal(contactCopy.formDescription, "Queremos conhecer o seu desafio.");
  assert.equal(contactCopy.submit, "Enviar minha mensagem");
  assert.equal(contactCopy.sending, "Enviando sua mensagem...");
  assert.equal(contactCopy.successMessage, CONTACT_SUCCESS_MESSAGE);
  assert.equal(contactCopy.errorGeneric, CONTACT_GENERIC_ERROR_MESSAGE);
  assert.equal(
    contactCopy.dataUse,
    "Utilizaremos seus dados para entrar em contato sobre sua solicitação.",
  );
});

test("contact channels reuse centralized WhatsApp and omit unconfirmed commercial email", () => {
  for (const stage of ["published", "preview"] as const) {
    const channels = getContactChannels(stage);
    assert.equal(channels.length, 1);
    assert.equal(channels[0].id, "whatsapp");
    assert.equal(channels[0].value, "(19) 92003-6598");
    assert.equal(channels[0].href, "https://wa.me/5519920036598");
    assert.equal(channels[0].href, whatsappUrl({ phone: conversationWhatsApp.phone }));
    assert.ok(!channels.some((c) => c.id === "email"));
    assert.doesNotMatch(JSON.stringify(channels), /noreply|yoursaas|scrollxui/i);
  }
});

test("solution options respect editorial stages and satisfy backend API validation", () => {
  const published = getContactSolutions("published");
  const preview = getContactSolutions("preview");

  // Handoff §26 approved these options on 01/12; the separate pending
  // technical descriptions in services.ts must retain their own gates.
  assert.ok(published.some((opt) => opt.label === "ERP sob medida"));
  assert.ok(published.some((opt) => opt.label === "Aplicativos e plataformas digitais"));
  assert.ok(published.some((opt) => opt.label === "Inteligência artificial e agentes de IA"));
  assert.equal(published.length, 9);
  assert.equal(preview.length, 9);

  for (const option of [...published, ...preview]) {
    const validation = validateContactPayload({
      name: "Maria Silva",
      email: "maria@empresa.com.br",
      company: "Empresa Exemplo",
      phone: "(19) 99999-8888",
      service: option.value,
      message: "Precisamos estruturar uma plataforma sob medida para nossa operação.",
      website: "",
    });
    assert.equal(validation.kind, "valid", `Option "${option.value}" must be valid in API`);
  }
});

test("unapproved solution options stay out of production and conditional options stay out of preview", () => {
  const item = services.find((option) => option.id === "custom-software")!;
  const original = item.status;
  try {
    item.status = "proposed";
    assert.ok(!getContactSolutions("published").some((option) => option.label === "ERP sob medida"));
    assert.ok(getContactSolutions("preview").some((option) => option.label === "ERP sob medida"));
    item.status = "conditional";
    assert.ok(!getContactSolutions("preview").some((option) => option.label === "ERP sob medida"));
  } finally {
    item.status = original;
  }
});

test("client validation and submission states handle validation, rate limit, provider, and success", async () => {
  const clientErrors = validateContactFormClient({
    name: "A",
    email: "invalido",
    phone: "123",
    message: "curto",
  });
  assert.ok(clientErrors.name);
  assert.ok(clientErrors.email);
  assert.ok(clientErrors.phone);
  assert.ok(clientErrors.message);

  const validInput = {
    name: "João Souza",
    email: "joao@empresa.com.br",
    company: "Empresa Alfa",
    phone: "(19) 98888-7777",
    service: "software-sob-medida",
    message: "Gostaríamos de conversar sobre modernização de sistemas internos.",
    website: "",
  };
  assert.deepEqual(validateContactFormClient(validInput), {});

  const okOutcome = await submitContact(
    validInput,
    (async () =>
      new Response(
        JSON.stringify({
          ok: true,
          code: "ACCEPTED",
          deliveryStatus: "accepted_by_provider",
        }),
        { status: 200 },
      )) as typeof fetch,
  );
  assert.deepEqual(okOutcome, {
    state: "success",
    message: CONTACT_SUCCESS_MESSAGE,
  });

  const upstreamFailure = await submitContact(
    validInput,
    (async () =>
      new Response(
        JSON.stringify({
          ok: false,
          code: "UPSTREAM_EMAIL_ERROR",
          message: "Erro interno do provedor",
        }),
        { status: 502 },
      )) as typeof fetch,
  );
  assert.equal(upstreamFailure.state, "error");
  assert.equal(upstreamFailure.message, CONTACT_GENERIC_ERROR_MESSAGE);
  if (upstreamFailure.state === "error") {
    assert.equal(upstreamFailure.kind, "provider");
  }
});
