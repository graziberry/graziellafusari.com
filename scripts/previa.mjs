// Node 22.14+. A prévia e o Next compartilham os mesmos textos, modelos e metadados.
import { copyFileSync, cpSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import { tmpdir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { redirecionar } from "./redirecionar.mjs";

const raiz = fileURLToPath(new URL("../", import.meta.url));
const [pasta, opcao] = process.argv.slice(2);
if (!pasta || pasta.startsWith("-") || (opcao && opcao !== "--apenas-rotas")) {
  throw new Error("Uso: node scripts/previa.mjs <diretório> [--apenas-rotas]");
}
const out = resolve(pasta);
const soRotas = opcao === "--apenas-rotas";
const auxiliar = resolve(tmpdir());
const temporario = mkdtempSync(join(auxiliar, "ritmos-previa-"));

// Mantém a hierarquia de diretórios ao converter os módulos locais para ESM.
function preparar(arquivo) {
  const ts = readFileSync(join(raiz, arquivo), "utf8");
  const js = stripTypeScriptTypes(ts).replace(
    /(\bfrom\s+)(["'])(@\/|\.\.?\/)([\w/-]+)\2/g,
    (_, de, aspas, base, nome) => de + aspas + (base === "@/" ? "../" : base) + nome + ".mjs" + aspas,
  );
  const destino = join(temporario, arquivo.replace(/\.ts$/, ".mjs"));
  mkdirSync(dirname(destino), { recursive: true });
  writeFileSync(destino, js, "utf8");
}

const carregar = nome => import(pathToFileURL(join(temporario, nome)).href);
const escapar = s => String(s).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

function documento(id, conteudo, seo) {
  const { title, description, alternates, openGraph, twitter } = seo.metadados(id);
  const imagem = openGraph.images[0];
  const meta = (tipo, nome, valor) => `<meta ${tipo}="${nome}" content="${escapar(valor)}">`;
  const campos = {
    "og:type": openGraph.type,
    "og:site_name": openGraph.siteName,
    "og:locale": openGraph.locale,
    "og:title": openGraph.title,
    "og:description": openGraph.description,
    "og:url": openGraph.url,
    "og:image": imagem.url,
    "og:image:width": imagem.width,
    "og:image:height": imagem.height,
    "og:image:alt": imagem.alt,
  };
  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#FAF7F0">
  <title>${escapar(title.absolute)}</title>
  ${meta("name", "description", description)}
  <link rel="canonical" href="${escapar(alternates.canonical)}">
  ${Object.entries(campos).map(([key, value]) => meta("property", key, value)).join("\n  ")}
  ${meta("name", "twitter:card", twitter.card)}
  ${meta("name", "twitter:title", twitter.title)}
  ${meta("name", "twitter:description", twitter.description)}
  ${meta("name", "twitter:image", twitter.images[0])}
  <link rel="icon" type="image/svg+xml" href="/marca.svg">
  <link rel="stylesheet" href="/ritmos/estilo.css">
  <script type="application/ld+json">${seo.dadosEstruturados(id)}</script>
  <script defer src="/ritmos/interface.js"></script>
</head>
<body class="estacao-verao">
<div data-pagina="${id}">${conteudo}</div>
</body>
</html>
`;
}

try {
  preparar("ritmos/dados.ts");
  const { paginas, destinoAntigo, dominio } = await carregar("ritmos/dados.mjs");
  if (!soRotas) {
    for (const arquivo of readdirSync(join(raiz, "ritmos"))) {
      if (arquivo.endsWith(".ts") && arquivo !== "dados.ts") preparar("ritmos/" + arquivo);
    }
    preparar("lib/whatsapp.ts");
    preparar("lib/seo.ts");
    const { render } = await carregar("ritmos/site.mjs");
    const seo = await carregar("lib/seo.mjs");
    cpSync(join(raiz, "public"), out, { recursive: true });
    for (const { id, slug } of paginas) {
      if (!/^\/(?:[a-z0-9-]+\/)*$/.test(slug)) throw new Error("Caminho de página inválido: " + slug);
      const destino = join(out, slug.slice(1));
      mkdirSync(destino, { recursive: true });
      writeFileSync(join(destino, "index.html"), documento(id, render(id), seo), "utf8");
    }
    copyFileSync(join(raiz, "app/globals.css"), join(out, "ritmos/estilo.css"));
    writeFileSync(join(out,"robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${dominio}/sitemap.xml\n`, "utf8");
    writeFileSync(join(out,"sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paginas.map(({slug})=>`<url><loc>${escapar(dominio+slug)}</loc></url>`).join("")}</urlset>\n`, "utf8");
    console.log(`${paginas.length} páginas geradas em ${out}.`);
  }
  await redirecionar(out, destinoAntigo);
  console.log(`${Object.keys(destinoAntigo).length} rotas antigas mapeadas.`);
} finally {
  if (dirname(temporario) === auxiliar && basename(temporario).startsWith("ritmos-previa-")) {
    rmSync(temporario, { recursive: true, force: true });
  }
}
