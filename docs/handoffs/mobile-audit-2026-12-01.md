# Auditoria da landing page em dispositivos móveis — 01/12/2026

## Diagnóstico confirmado

No site publicado, https://www.sejafluxo.com/, o conteúdo principal contém somente `#inicio` e `#contato`, além do rodapé fora do main. Isso foi confirmado no DOM em desktop (1280×720) e em duas larguras móveis (390×844 e 320×568). As seções intermediárias não estão escondidas por CSS: não são renderizadas em produção.

`components/home/HomeExperience.tsx` passa `preview` apenas quando `NODE_ENV === "development"`; builds passam `published`. `content/selectors.ts:isVisible` permite conteúdo `proposed` somente em preview. Empresas (`homeSectionCopy.partners`), soluções (`acceleration`), metodologia, CTA intermediário, FAQ, projetos e depoimentos continuam propostos ou sujeitos a autorização editorial. Os componentes retornam null ou deixam de ser compostos quando seus dados são filtrados. O contato é composto independentemente desse filtro de seção.

Isso explica a diferença entre a prévia local completa e o site publicado reduzido, inclusive no desktop. Não foi confirmado um defeito exclusivo de celular.

## Verificações realizadas

- 1280×720: seções `inicio` e `contato`; documento com 3592 px de altura.
- 390×844: mesmas seções; documento com 4128 px de altura e largura de 380 px, sem overflow horizontal positivo. Rolagem nativa até o fim confirmada: scrollY 3284 px e rodapé terminando em aproximadamente 844 px da viewport. Captura inspecionada mostrou créditos e link final de contato.
- 320×568: mesmas seções; largura do documento 310 px, sem overflow horizontal positivo. Hero com estágio de 620 px e texto/CTA terminando aproximadamente em 476 px.
- Meta viewport correto: `width=device-width, initial-scale=1`.
- Sem erros de console registrados na aba durante a verificação. Emulação por viewport de navegador desktop; não substitui teste em Safari/iOS ou Android físico.
- `21st review . --json`: 174 arquivos, zero erros, 11 avisos e 287 sugestões. Nenhuma correção automática aplicada; a conclusão principal foi confirmada por leitura de código e DOM publicado.
- Inspeção complementar: soluções usam overflow horizontal nativo no mobile, exigindo deslize lateral para os outros cards. Esse comportamento existe na implementação de preview; a seção está ausente do site publicado e não foi testada em execução local nesta auditoria.

## Encaminhamento

Revisar e aprovar individualmente os conteúdos destinados à publicação e registrar as autorizações exigidas para marcas, cases e depoimentos; depois validar o build de produção e publicar mediante autorização. Não trocar indiscriminadamente o estágio de produção para preview, pois isso também expõe conteúdo em revisão.

Nenhum componente, token, configuração, dependência ou conteúdo comercial foi alterado. Nenhum deploy, commit, push ou instalação foi realizado. Somente este relatório e a entrada correspondente em `docs/AGENT-HANDOFF.md` foram adicionados. Testes de aplicação não foram executados: auditoria sem mudanças de implementação.
