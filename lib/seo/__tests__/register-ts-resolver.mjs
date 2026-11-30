/**
 * Hook de resolução para executar os testes TypeScript de lib/seo com o
 * runner nativo do Node (type stripping), sem dependências adicionais.
 * Permite imports relativos sem extensão (padrão do projeto com
 * moduleResolution "bundler"), acrescentando ".ts" quando necessário.
 *
 * Uso: node --import ./lib/seo/__tests__/register-ts-resolver.mjs --test lib/seo/__tests__/
 */
import { registerHooks } from "node:module";

registerHooks({
  resolve(specifier, context, nextResolve) {
    try {
      return nextResolve(specifier, context);
    } catch (error) {
      const isRelative = specifier.startsWith("./") || specifier.startsWith("../");
      if (isRelative && !/\.[cm]?[jt]sx?$/.test(specifier)) {
        return nextResolve(`${specifier}.ts`, context);
      }
      throw error;
    }
  },
});
