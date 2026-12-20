import { arte, estrela, fotoReal, icone, link, rotulo, wa } from "./elementos";

const caminhos = [
  ["outono", "Alquimia do Lar","Arquitetura Holística","A casa como extensão de quem vive nela. Arquitetura holística para transformar seus ambientes, com ou sem reforma.","/alquimia-do-lar/"],
  ["primavera","Alquimia dos Sentidos","Perfumaria Botânica","O aroma como linguagem de memória e presença. Perfumaria botânica e ancestral, para você e para a sua casa.","/alquimia-dos-sentidos/"],
  ["inverno","Alquimia da Alma","Atendimentos Integrativos","Um espaço de escuta para o seu momento interior. Atendimentos integrativos com práticas escolhidas em conjunto.","/alquimia-da-alma/"]
];
const livro = "/alquimia-dos-ritmos/";
export const nomeAmostra:Record<number,string> = {1:"Capa de A Alquimia dos Ritmos 2027",12:"A respiração da Terra",15:"Vivenciar a estação ou trazer a estação para si",19:"Verão, vitalidade e expansão",21:"Amaterasu e Ame-no-Uzume",29:"Calendário de dezembro de 2026"};
export function amostra(n:number,classe="",prioridade=false){
  return `<button type="button" class="amostra ${classe}" data-amostra="${n}" aria-label="Ampliar página ${n}, ${nomeAmostra[n]}" aria-haspopup="dialog">
    <img width="1240" height="${n===15?877:1754}" src="/ritmos/amostras/p${n}.webp" alt="${nomeAmostra[n]}" ${prioridade?'fetchpriority="high"':'loading="lazy"'}>
    <span class="zoom">${icone('abrir')}</span>
  </button>`;
}
function orbita(){
  return `<svg class="orbita" aria-hidden="true" viewBox="0 0 544 510" fill="none" stroke="currentColor">
    <path stroke-width=".9" d="M78 331A218 218 0 1 1 448 377"/>
    <path stroke-width=".65" d="M462 371a228 228 0 0 1-366 17M83 126a228 228 0 0 1 235-99"/>
    <circle cx="83" cy="126" r="2" fill="currentColor"/>
    <circle cx="448" cy="377" r="2" fill="currentColor"/>
    <g transform="translate(278 249)" stroke-width="1">
      ${Array.from({length:31},(_,i)=>`<path transform="rotate(${-75+i*5})" d="M0 -208V-${i%3?197:188}"/>`).join("")}
    </g>
  </svg>`;
}
function diagrama(){
  return `<figure class="roda" role="img" aria-label="A respiração da Terra. Outono, inspiração. Inverno, interiorização. Primavera, expiração. Verão, expansão.">
    <svg viewBox="0 0 400 320" aria-hidden="true" fill="none" stroke="#839078" stroke-width="1.45">
      <g transform="translate(200 160)">${['#7C9BB9','#8EAB75','#D8AE52','#B58056'].map((cor,i)=>`
        <g transform="rotate(${i*90})"><path d="M16-96A97 97 0 0 1 96-17l-6-6m6 6 3-8"/>
        <circle cy="-97" r="10" fill="${cor}" stroke="none"/></g>`).join("")}
        <circle r="63" fill="#54674E" fill-opacity=".065" stroke="none"/>
      </g>
    </svg>
    <span>Inverno<small>Interiorização</small></span><span>Primavera<small>Expiração</small></span>
    <span>Verão<small>Expansão</small></span><span>Outono<small>Inspiração</small></span><em>A respiração<br>da Terra</em>
  </figure>`;
}
export function inicio(){
  return `<section class="hero inicio">
    <div class="envoltura dupla">
      <div class="abertura">
        ${rotulo("ARQUITETURA · PERFUMARIA · CUIDADO INTEGRATIVO")}
        <h1>Nós somos <em>natureza.</em></h1>
        <p>E, como a natureza, temos tempos de florescer e tempos de recolher. Sou Graziella Fusari, arquiteta e perfumista botânica, e o meu trabalho é ajudar você a reencontrar o seu ritmo: na casa, nos sentidos e na vida interior.</p>
        <div class="acoes">${link('Conheça a Alquimia dos Ritmos',livro,'botao')}${wa('Converse comigo','homepage',true)}</div>
      </div>
      <figure class="retrato">
        <div class="ilustracao">${orbita()}${estrela}${estrela}${estrela}${estrela}${arte('estacao','Aquarela botânica da estação',true)}</div>
      </figure>
    </div>
    <span class="divisor" aria-hidden="true">${estrela}</span>
  </section>
  <section class="secao alternada filosofia">
    <div class="envoltura dupla">
      ${diagrama()}
      <div>${rotulo('A FILOSOFIA')}
        <h2>A Alquimia dos Ritmos</h2>
        <p>A antroposofia chegou à minha vida aos quinze anos, dentro de casa, pelas mãos do meu pai. Dela nasceu o olhar que me guia até hoje: o ser humano e a natureza não se separam.</p>
        <p>Rudolf Steiner descreveu o ano como uma grande respiração da Terra. No verão, ela se expande para a luz. No inverno, se recolhe para dentro. Nós também respiramos assim, mas a vida contemporânea, com tantos estímulos e tanta pressa, nos fez esquecer esse movimento.</p>
        <p>A Alquimia dos Ritmos é o meu convite para lembrar. Ela se desdobra em três caminhos de cuidado, que podem ser vividos juntos ou separados.</p>
      </div>
    </div>
  </section>
  <section class="secao caminhos" aria-label="Os três caminhos" id="servicos"><div class="envoltura cartoes tres">
    ${caminhos.map(([imagem,titulo,subtitulo,texto,href])=>`<article>${arte(imagem)}<h2>${titulo}</h2><p class="caminho-subtitulo">${subtitulo}</p><p>${texto}</p><a class="texto" aria-label="Conhecer ${titulo}" href="${href}">Conhecer ${icone('seta')}</a></article>`).join('')}
  </div></section>
  <section class="secao alternada livro-inicio"><div class="envoltura dupla">
    <a href="${livro}" class="capa"><img src="/ritmos/amostras/p1.webp" width="1240" height="1754" loading="lazy" alt="${nomeAmostra[1]}"></a>
    <div>${rotulo('O ALMANAQUE 2027')}
      <h2>Um ano inteiro em sintonia com a natureza</h2>
      <p><i>A Alquimia dos Ritmos: Almanaque dos Ciclos da Natureza e da Alma</i> acompanha você de dezembro de 2026 a dezembro de 2027, pelas estações do hemisfério sul. Calendário lunar, deusas e arquétipos, cores, aromas, alimentação, meditações e pequenos rituais para cada estação.</p>
      <p data-verao>É tempo de verão. Que tal começar o ano com ele?</p>
      <div class="acoes">${link('Quero o almanaque',livro,'botao')}</div>
    </div>
  </div></section>
  <section class="secao autora"><div class="envoltura dupla">
    <div>${rotulo('PRAZER, SOU GRAZIELLA')}
      <p>Desde criança sinto os espaços de forma intensa: os sons, as texturas, os cheiros. A arquitetura me deu a técnica para transformar o que eu sentia em espaço. O olfato me levou à perfumaria. A antroposofia, a pedagogia Waldorf e a espiritualidade me ensinaram a respeitar os ritmos. Hoje, todos esses caminhos têm um nome.</p>
      ${link("Leia minha história","/sobre/")}
    </div>
    ${fotoReal("tintura")}
  </div></section>
  <section class="secao fecho centro"><div class="leitura">
    ${estrela}<h2>Qual parte da sua vida pede um novo ritmo agora?</h2>
    <p>Pode ser a casa, pode ser um aroma, pode ser você. A primeira conversa serve para entender o seu momento e encontrar o caminho que faz sentido.</p>
    <div class="acoes">${wa("Conversar pelo WhatsApp")}</div>
  </div></section>`;
}
