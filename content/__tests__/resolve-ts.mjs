// Resolve imports relativos sem extensão (padrão do bundler do projeto) ao
// executar os testes diretamente no Node, sem instalar dependências.
export async function resolve(specifier, context, nextResolve) {
  try {
    return await nextResolve(specifier, context);
  } catch (error) {
    if (specifier.startsWith(".")) {
      for (const suffix of [".ts", "/index.ts"]) {
        try {
          return await nextResolve(specifier + suffix, context);
        } catch {
          // tenta o próximo sufixo
        }
      }
    }
    throw error;
  }
}
