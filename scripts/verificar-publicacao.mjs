import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { runInNewContext } from 'node:vm';

const out = resolve(process.argv[2] || 'out');
const routes = ['/', '/alquimia-dos-ritmos/', '/alquimia-do-lar/', '/alquimia-dos-sentidos/', '/alquimia-da-alma/', '/sobre/', '/contato/', '/cuidados-e-limites/'];
const redirects = {
  '/arquitetura-terapeutica/': '/alquimia-do-lar/',
  '/perfumaria-terapeutica/': '/alquimia-dos-sentidos/',
  '/terapias-individuais/': '/alquimia-da-alma/',
  '/servicos/': '/',
  '/processo/': '/alquimia-do-lar/',
  '/servicos/arquitetura-terapeutica/': '/alquimia-do-lar/',
  '/servicos/perfumaria-terapeutica/': '/alquimia-dos-sentidos/',
  '/servicos/atendimentos-terapeuticos-individuais/': '/alquimia-da-alma/',
};
const checkout = 'https://pay.hotmart.com/X109054823Y';
let resources = 0;
let structured = 0;
let contacts = 0;
const checkedCss = new Set();

function localFile(url) {
  const file = join(out, decodeURIComponent(url.pathname));
  return existsSync(file) && statSync(file).isDirectory() ? join(file, 'index.html') : file;
}
function verifyTarget(target, route) {
  if (/^(data:|blob:)/.test(target)) return;
  const url = new URL(target.replaceAll('&amp;', '&'), `https://graziellafusari.com${route}`);
  if (url.protocol === 'mailto:') {
    assert.equal(url.pathname, 'contato@graziellafusari.com');
    contacts++;
    return;
  }
  if (url.hostname === 'wa.me') {
    assert.equal(url.pathname, '/5511976217579');
    assert.ok(url.searchParams.get('text'));
    contacts++;
    return;
  }
  if (url.hostname.endsWith('hotmart.com')) {
    assert.equal(url.href, checkout);
    return;
  }
  if (url.origin !== 'https://graziellafusari.com') return;
  const file = localFile(url);
  assert.ok(existsSync(file), `${route}: recurso ausente ${target}`);
  if (url.hash && file.endsWith('.html')) {
    assert.ok(readFileSync(file, 'utf8').includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), `${route}: âncora ausente ${target}`);
  }
  resources++;
  if (file.endsWith('.css') && !checkedCss.has(file)) {
    checkedCss.add(file);
    const css = readFileSync(file, 'utf8');
    for (const match of css.matchAll(/url\(\s*["']?([^"')\s]+)["']?\s*\)/g)) verifyTarget(match[1], url.pathname);
  }
}

for (const route of routes) {
  const html = readFileSync(join(out, route, 'index.html'), 'utf8');
  assert.equal((html.match(/<h1\b/g) || []).length, 1, `${route}: título principal`);
  assert.ok(html.includes(`rel="canonical" href="https://graziellafusari.com${route}"`), `${route}: URL canônica`);
  assert.match(html, /name="description" content="[^"]+"/);
  assert.match(html, /property="og:image" content="[^"]+"/);
  assert.ok(html.includes('Atendimento exclusivamente online.'));
  assert.match(html, /<footer>[\s\S]*<a href="https:\/\/www\.instagram\.com\/graziellafusari\/" target="_blank" rel="noopener">@graziellafusari<\/a>/);
  const visibleText = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');
  assert.doesNotMatch(visibleText, /\[(?:foto|imagem|vídeo|inserir)|lorem ipsum|texto provisório|preço a definir|Consultoria Essencial|Consultoria Completa|atendimento presencial/i);
  assert.doesNotMatch(html, /<form\b|<input\b[^>]*type="email"/i, `${route}: Carta dos Ritmos deve permanecer desativada`);
  for (const match of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    const data = JSON.parse(match[1]);
    assert.equal(data['@context'], 'https://schema.org');
    structured++;
  }
  for (const match of html.matchAll(/<(?:a|link|script|img)\b[^>]*\b(?:href|src)="([^"]+)"/g)) verifyTarget(match[1], route);
  for (const match of html.matchAll(/<img\b[^>]*\bsrc="[^"]+"[^>]*>/g)) assert.match(match[0], /\balt="[^"]*"/, `${route}: texto alternativo`);
}

const sales = readFileSync(join(out, 'alquimia-dos-ritmos/index.html'), 'utf8');
assert.ok(sales.includes('ALMANAQUE 2027'));
assert.ok(sales.includes('R$ 37,00'));
assert.ok(sales.includes(checkout));
assert.ok(sales.includes('Você tem 7 dias de garantia pela Hotmart.'));
const contact = readFileSync(join(out, 'contato/index.html'), 'utf8');
assert.equal((contact.match(/href="https:\/\/www\.instagram\.com\/graziellafusari\/"/g) || []).length, 2);
const notFound = readFileSync(join(out, '404.html'), 'utf8');
assert.ok(notFound.includes('Esta página se perdeu no caminho.'));
assert.ok(notFound.includes('Talvez o endereço tenha mudado. Você pode voltar ao início ou conhecer o almanaque.'));
assert.match(notFound, /<header\b/);
assert.match(notFound, /<footer\b/);
assert.match(notFound, /href="\/">Voltar ao início<\/a>/);
assert.match(notFound, /href="\/alquimia-dos-ritmos\/">Conhecer o almanaque<\/a>/);
const bookGraph = [...sales.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap(match => JSON.parse(match[1])['@graph'] || []);
assert.equal(bookGraph.find(item => item['@type'] === 'Book')?.bookEdition, '2027');
const lar = readFileSync(join(out, 'alquimia-do-lar/index.html'), 'utf8');
for (const anchor of ['consultoria', 'projeto-integral', 'modalidades', 'fundamentos', 'harmonizacao']) assert.ok(lar.includes(`id="${anchor}"`));
for (const [oldRoute, destination] of Object.entries(redirects)) {
  const html = readFileSync(join(out, oldRoute, 'index.html'), 'utf8');
  assert.ok(html.includes(`rel="canonical" href="https://graziellafusari.com${destination}"`));
  assert.match(html, /noindex, follow/);
  const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
  let redirected;
  runInNewContext(script, {location: {search: '?utm_source=verificacao', hash: '#consultoria', replace: value => { redirected = value; }}});
  assert.equal(redirected, `${destination}?utm_source=verificacao#consultoria`);
  assert.ok(existsSync(join(out, destination, 'index.html')));
}
assert.equal(readFileSync(join(out, 'CNAME'), 'utf8').trim(), 'graziellafusari.com');
const sitemap = readFileSync(join(out, 'sitemap.xml'), 'utf8');
for (const route of routes) assert.ok(sitemap.includes(`https://graziellafusari.com${route}`));
function walk(directory) {
  return readdirSync(directory).flatMap(name => {
    const file = join(directory, name);
    return statSync(file).isDirectory() ? walk(file) : file;
  });
}
assert.ok(!walk(out).some(file => /\.pdf$/i.test(file)), 'Não publicar o PDF completo do almanaque');
assert.ok(existsSync(join(out, 'ritmos/arte/perfumaria-caderno.webp')));
assert.ok(existsSync(join(out, 'ritmos/arte/perfumaria-tintura.webp')));
console.log(JSON.stringify({status: 'aprovado', paginas: routes.length, rotasAntigas: Object.keys(redirects).length, recursosELinksLocais: resources, contatos: contacts, dadosEstruturados: structured, cartaDosRitmos: 'desativada'}, null, 2));
