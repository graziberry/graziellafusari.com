import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Limita a escrita às pastas antigas, inclusive dentro de /servicos/.
const origens = new Set([
  "/arquitetura-terapeutica/",
  "/perfumaria-terapeutica/",
  "/terapias-individuais/",
  "/servicos/",
  "/processo/",
  "/servicos/arquitetura-terapeutica/",
  "/servicos/perfumaria-terapeutica/",
  "/servicos/atendimentos-terapeuticos-individuais/",
]);
const destinos = new Set(["/", "/alquimia-do-lar/", "/alquimia-dos-sentidos/", "/alquimia-da-alma/"]);

function paginaDeTransicao(destino) {
  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, follow">
  <title>Novo endereço da página | Graziella Fusari</title>
  <link rel="canonical" href="https://graziellafusari.com${destino}">
  <script>location.replace("${destino}" + location.search + location.hash);</script>
  <noscript><meta http-equiv="refresh" content="0;url=${destino}"></noscript>
  <style>
    body { margin: 12vh auto; padding: 0 1.5rem; max-width: 34rem; color: #3e3a33; background: #faf7f0; font: 1.125rem/1.6 Georgia, serif; }
    a { color: #54674e; text-underline-offset: .2em; }
  </style>
</head>
<body>
  <main>
    <p>Esta página mudou de endereço.</p>
    <a href="${destino}">Abrir a página no novo endereço</a>
  </main>
</body>
</html>
`;
}

/**
 * @param {string} out Raiz da exportação estática.
 * @param {Record<string, string>} destinoAntigo Mapeamento definido em ritmos/dados.ts.
 */
export function redirecionar(out, destinoAntigo) {
  const rotas = Object.entries(destinoAntigo);
  for (const [origem, destino] of rotas) {
    if (!origens.has(origem) || !destinos.has(destino)) {
      throw new Error(`Redirecionamento desconhecido: ${origem} → ${destino}`);
    }
  }

  const regras = [];
  mkdirSync(out, { recursive: true });
  for (const [origem, destino] of rotas) {
    const pasta = join(out, origem.slice(1, -1));
    mkdirSync(pasta, { recursive: true });
    writeFileSync(join(pasta, "index.html"), paginaDeTransicao(destino), "utf8");
    regras.push(`${origem} ${destino} 301`, `${origem.slice(0, -1)} ${destino} 301`);
  }
  writeFileSync(join(out, "_redirects"), regras.join("\n") + "\n", "utf8");
}
