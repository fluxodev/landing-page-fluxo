import { serializeJsonLd, type JsonLdGraph, type JsonLdNode } from "./json-ld";

/**
 * Script JSON-LD (Server Component, sem JS no cliente).
 * Padrão recomendado pela documentação do Next.js (App Router > JSON-LD),
 * com serialização segura contra injeção via `serializeJsonLd`.
 */
export default function JsonLd({ data }: { data: JsonLdGraph | JsonLdNode }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}
