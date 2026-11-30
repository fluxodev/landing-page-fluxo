# Dados Geográficos Locais (`public/data/geography`)

## `countries-110m.json`

- **Origem canônica**: `world-atlas@2` (`https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json` · repositório `https://github.com/topojson/world-atlas`)
- **Base cartográfica**: [Natural Earth](https://www.naturalearthdata.com/) (`1:110m Cultural Vectors — Admin 0 Countries`)
- **Formato**: TopoJSON (`177` países em `objects.countries`, `595` arcos costeiros/fronteiriços deduplicados, `8.246` vértices quantizados)
- **Tamanho**: `107.761 bytes` (`~105,2 KiB` descomprimido · `~29 KiB` gzip)
- **SHA-256**: `2516c915867c7baf18ddec727aec46c315541a07cfb3d79a6559b05d5e94eee8`
- **Consumidor principal**: `components/ui/GlobeWireframe.tsx` (carregado localmente sob demanda, com cache em memória e fallback geográfico SVG estático embutido para SSR / ausência de JS / falha de rede).

## Licenciamento

1. **Dados cartográficos (Natural Earth)**: **Domínio Público (*Public Domain*)** — uso livre comercial e não comercial.
2. **Empacotamento TopoJSON (`world-atlas`)**: **Licença ISC** — Copyright 2013-2019 Michael Bostock. Texto integral registrado em `docs/THIRD-PARTY-NOTICES.md`.
