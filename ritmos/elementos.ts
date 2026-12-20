import { getWhatsAppHref, type WhatsAppMessageKey } from "../lib/whatsapp";
import { dados, pagina, email } from "./dados";

const icones = {
  seta: '<path d="M3 12h17m-6-6 6 6-6 6"/>',
  livro: '<path d="M12 6C9 4 5 4 2 4.5v14c3-.6 7-.5 10 1.5 3-2 7-2.1 10-1.5v-14C19 4 15 4 12 6Zm0 0v14"/>',
  whats: '<path d="M20.6 12a8.75 8.75 0 0 1-12.9 7.7L3 21l1.3-4.6A8.75 8.75 0 1 1 20.6 12Z"/><path fill="currentColor" stroke="none" d="M8.8 7.2c.4-.2.9-.1 1.1.4l1 2.1c.1.3.1.5-.1.8l-.7.9c.5 1.3 1.5 2.2 3 2.8l.9-1c.2-.2.4-.3.7-.2l2.1 1c.3.2.4.4.3.9-.2 1.1-1.3 1.9-2.5 1.8-3.6-.4-7.1-4.1-7.4-6.8-.1-1.1.5-2.1 1.6-2.7"/>',
  imagem:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 17 5-5 4 4 3-3 6 5"/><circle cx="15" cy="9" r="1.45"/>',
  abrir:'<circle cx="10" cy="10" r="6.8"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>',
  fechar:'<path d="M5 5l14 14M19 5 5 19"/>',
  menu:'<path d="M2 6h20M2 12h20M2 18h20"/>',
  carta:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 6 10 8L22 6"/>'
};
export function icone(nome: keyof typeof icones) {
  return `<svg class="icone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icones[nome]}</svg>`;
}
export const estrela = '<svg class="estrela" aria-hidden="true" viewBox="0 0 40 40"><path fill="currentColor" d="M20 0C21.7 16.2 23.8 18.3 40 20 23.8 21.7 21.7 23.8 20 40 18.3 23.8 16.2 21.7 0 20 16.2 18.3 18.3 16.2 20 0Z"/></svg>';
export const sol = `<svg viewBox="0 0 64 56" aria-hidden="true" class="sol" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round">
  <path d="M4 39h56M14 44h36M24 49h16M17 39a15 15 0 1 1 30 0"/>
  ${Array.from({length:15},(_,i)=>`<path transform="rotate(${(i-7)*11.25} 32 39)" d="M32 19V${i%2?6:12}"/>`).join("")}
  <path stroke="none" fill="currentColor" d="M32 28q.5 5.4 6 6-5.5.5-6 5-.5-4.5-6-5 5.5-.6 6-6Z"/>
</svg>`;
export const marca = `<a class="marca" href="/" aria-label="Graziella Fusari, início">${sol}<span>Graziella Fusari</span></a>`;
export const rotulo = (texto: string) => `<p class="rotulo">${texto}</p>`;
export function link(texto: string,href: string,estilo: "texto"|"botao"="texto"){
  return `<a href="${href}" class="${estilo}">${texto} ${icone("seta")}</a>`;
}
export function wa(texto: string,tipo: WhatsAppMessageKey="homepage",secundario=false) {
  return `<a class="botao${secundario?" contorno":""}" href="${getWhatsAppHref(tipo)}" target="_blank" rel="noopener noreferrer">${icone("whats")} ${texto}</a>`;
}
export function arte(nome:string,alt="",prioridade=false) {
  const sazonal = nome==="estacao";
  const n = sazonal?"verao":nome;
  const h = n==="capa"?1500:n==="inverno"||n==="primavera"?500:667;
  return `<img class="aquarela aq-${nome}" ${sazonal?'data-estacao=""':''} src="/ritmos/arte/${n}.webp" width="1000" height="${h}" alt="${alt}" ${prioridade?'fetchpriority="high"':'loading="lazy"'}>`;
}
export function foto(nome="estacao") {
  return `<figure class="reserva">${arte(nome)}</figure>`;
}
export function fotoReal(nome:"caderno"|"tintura",prioridade=false) {
  const tintura=nome==="tintura";
  return `<figure class="foto-real"><img src="/ritmos/arte/perfumaria-${nome}.webp" width="${tintura?1108:1120}" height="${tintura?1420:1400}" alt="${tintura?'Graziella Fusari preparando uma tintura botânica':'Graziella registrando suas pesquisas de perfumaria no caderno'}" ${prioridade?'fetchpriority="high"':'loading="lazy"'}></figure>`;
}
export function cabecalho(id:number){
  return `<a class="pular" href="#conteudo">Pular para o conteúdo</a>
  <header class="cabecalho"><div class="envoltura topo">
    ${marca}
    <button class="menu" type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="navegacao">${icone('menu')}${icone('fechar')}</button>
    <nav aria-label="Principal" id="navegacao">${['Alquimia dos Ritmos','Lar','Sentidos','Alma','Minha história','Contato'].map((nome,i)=>`<a href="${pagina(i+2).slug}" ${id===i+2?'aria-current="page"':''}>${nome}</a>`).join(' ')}</nav>
    <a class="botao topo-livro" href="/alquimia-dos-ritmos/" aria-label="Conheça o almanaque">${icone("livro")} Conheça o almanaque</a>
  </div></header>`;
}
export function rodape(){
  return `<footer>
    <div class="envoltura rodape"><div><p><strong>Graziella Fusari</strong> · Arquiteta e urbanista · Perfumista botânica e ancestral</p>
      <p>Atendimento exclusivamente online.</p></div>
      <div class="redes"><p class="links-contato">${dados.instagram?`<a href="${dados.instagram}" target="_blank" rel="noopener">@graziellafusari</a><span class="separador" aria-hidden="true"> · </span>`:''}<a href="${getWhatsAppHref()}" target="_blank" rel="noopener noreferrer">WhatsApp</a><span class="separador" aria-hidden="true"> · </span><a href="mailto:${email}">${email}</a></p>
      <p class="links-legais"><a href="/cuidados-e-limites/">Cuidados e limites</a><span class="separador" aria-hidden="true"> · </span><span>© 2026 Graziella Fusari</span></p></div></div>
  </footer>`;
}
