import { dados } from "./dados";
import { rotulo, link, fotoReal, arte, icone, estrela } from "./elementos";
import { amostra } from "./inicio";

const itens = [
  "<strong>As quatro estações</strong>, cada uma com sua fase da Lua e seu arquétipo: o verão da Mãe, o outono da Lua Nova, o inverno da Anciã, a primavera da Donzela.",
  "<strong>Deusas e figuras de várias tradições</strong>, de Amaterasu a Pachamama, de Perséfone a Baba Yaga e Héstia, contadas como histórias e lidas como espelhos dos nossos processos.",
  "<strong>Cores e aromas de cada estação</strong>, com o olhar de uma perfumista botânica: cítricos e florais solares no verão, terrosos e amadeirados no outono, resinas no inverno, flores e verdes na primavera.",
  "<strong>Alimentação ao longo do ano</strong>, com os alimentos da estação no Brasil e o olhar antroposófico sobre raízes, folhas, flores e frutos. Sem dietas e sem regras.",
  "<strong>Práticas e rituais simples:</strong> a meditação das estações, banho solar, escalda-pés, banho aromático, perguntas de auto-observação e um diário de reflexões.",
  "<strong>Calendário mês a mês</strong>, com fases da Lua, solstícios, equinócios e eclipses no horário de Brasília, e uma folha de anotações depois de cada mês. As páginas do calendário podem ser impressas separadamente."
];
const perguntas = [
  [
    "Como recebo o almanaque?",
    "Depois da compra pela Hotmart, você recebe dois arquivos em PDF: um preparado para imprimir em casa e outro pronto para levar à gráfica. Você escolhe como quer ter o seu almanaque nas mãos."
  ],
  [
    "Preciso conhecer antroposofia?",
    "Não. O almanaque foi escrito para a vida cotidiana, sem complexidade desnecessária."
  ],
  [
    "Serve para quem mora em qualquer lugar do Brasil?",
    "Sim. O calendário segue as estações do hemisfério sul e o horário de Brasília, e a alimentação respeita as diferenças de cada região."
  ],
  [
    "E se eu começar depois de dezembro?",
    "Você pode começar em qualquer estação. O almanaque acompanha o ano, mas não exige que você siga do início ao fim."
  ],
  [
    "As práticas substituem tratamento?",
    "Não. São propostas de autocuidado e contemplação, com orientações de segurança para velas, óleos, banhos e plantas."
  ],
  [
    "Tem garantia?",
    dados.garantia
  ]
];
function comprar(preco=true){
  const nome = "Quero o meu almanaque"+(preco?" · R$ "+dados.preco:"");
  return `<a class="botao" href="${dados.pagamento}" target="_blank" rel="noopener noreferrer">${nome} ${icone("seta")}</a>`;
}
export function almanaque(){
  return `<section class="hero venda"><div class="envoltura dupla">
    <div>${rotulo('ALMANAQUE 2027')}
      <h1>A Alquimia dos Ritmos</h1>
      <p class="subtitulo">Almanaque dos Ciclos da Natureza e da Alma</p>
      <p>Calendário, práticas e saberes para um ano em sintonia com a natureza e com a sua essência.</p>
      <div class="acoes">${comprar()}</div>
      <p class="pequeno">De dezembro de 2026 a dezembro de 2027 · Hemisfério sul · Dois PDFs: para imprimir em casa e para gráfica</p>
    </div>
    <div class="mostruario">${estrela}${amostra(1,'capa',true)}${estrela}</div>
  </div></section>
  <section class="secao centro alternada reconhecimento"><div class="leitura">
    ${estrela}
    <p>Você cuida de tudo e de todos, e às vezes esquece de cuidar de si?</p>
    <p>Sente que vive mais conectada ao mundo de fora do que a você mesma? Que as estações passam e você nem percebeu a luz mudar? Que descansar dá culpa?</p>
    <p class="destaque">Não é falta de disciplina. É falta de ritmo.</p>
  </div></section>
  <section class="secao ideia"><div class="envoltura dupla">
    ${amostra(12)}
    <div>${rotulo('A IDEIA')}
      <h2>Tudo o que é vivo respira</h2>
      <p>Há momentos de expansão e de recolhimento, de atividade e de repouso, de crescimento e de transformação. A natureza sabe disso. Nós esquecemos.</p>
      <p>Este almanaque nasceu da minha própria experiência com os ritmos, na minha vida, na minha família e na educação do meu filho. Quando passei a respeitá-los, percebi mudanças na minha disposição, no estresse e na harmonia da casa. Muitos desses saberes estavam espalhados. Eu quis reuni-los num guia simples, para a vida real.</p>
    </div>
  </div></section>
  <section class="secao alternada jeitos"><div class="envoltura">
    <blockquote class="destaque centro">“Às vezes eu me pego pensando: Nossa, eu tô precisando de verão na minha vida.”</blockquote>
    <p class="centro">Por isso, o almanaque pode ser usado de duas formas.</p>
    <div class="dupla"><div><h2>Vivenciar a estação</h2><p>acompanhar cada estação enquanto ela acontece lá fora.</p></div>
      <div><h2>Evocar a estação</h2><p>buscar as qualidades de outra estação quando a sua vida interior pedir. Sol no meio do inverno, recolhimento em pleno verão.</p></div>
    </div>${amostra(15,"trecho")}
  </div></section>
  <section class="secao dentro"><div class="envoltura">
    <div class="centro">${rotulo("O QUE VOCÊ ENCONTRA")}<h2>Dentro do almanaque</h2></div>
    <ul class="itens">${itens.map(x=>`<li>${x}</li>`).join("")}</ul>
    <div class="amostras" tabindex="0" role="region" aria-label="Páginas de amostra">${[19,21,29].map(n=>amostra(n)).join("")}</div>
    <div class="paginacao" role="group" aria-label="Selecionar amostra">${[19,21,29].map((n,i)=>`<button type="button" data-foto="${i}" aria-label="Página ${n}" aria-pressed="${i===0}"></button>`).join("")}</div>
    <div class="centro"><div class="acoes">${comprar(false)}</div></div>
  </div></section>
  <section class="secao centro alternada"><div class="leitura">
    <h2>Um convite, nunca uma obrigação</h2>
    <p>Este almanaque não veio para acrescentar tarefas à sua vida. Se uma prática de autocuidado vira cobrança, ela perde o sentido. Você escolhe o dia, a prática e o tempo. Um ou dois minutos de respiração já são um começo.</p>
  </div></section>
  <section class="secao centro"><div class="leitura">
    <h2>Para quem é</h2>
    <p>Para mulheres que querem desacelerar sem abandonar a vida que têm. Para quem ama plantas, aromas e os ciclos da Lua. Para mães que vivem ou se interessam pela pedagogia Waldorf. Para quem busca autoconhecimento com delicadeza, sem rigidez e sem complicação.</p>
  </div></section>
  <section class="secao alternada autora"><div class="envoltura dupla">
    ${fotoReal("tintura")}
    <div>${rotulo("QUEM ESCREVE")}
      <p>Sou Graziella Fusari, arquiteta e urbanista, pós-graduada em gestão ambiental e perfumista botânica e ancestral. A antroposofia faz parte da minha vida há mais de trinta anos. Sou mãe Waldorf e oriento outras famílias no caminho dos ritmos.</p>
      <p>Nada neste almanaque é improvisado. É fruto de muitos anos de estudo e vivência.</p>
      ${link("Conheça minha história","/sobre/")}
    </div>
  </div></section>
  <section class="secao"><div class="leitura">
    <h2>Perguntas frequentes</h2>
    <div class="acordeao">${perguntas.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>
  </div></section>
  <section class="secao centro fecho fim-livro">${arte("estacao")}<div class="leitura">
    <h2>Nós somos natureza</h2>
    <p>Que este ano seja vivido com mais presença, mais pausa e mais escuta.</p>
    <div class="acoes">${comprar()}</div>
  </div>${arte("estacao")}</section>
  <dialog id="ampliacao" aria-labelledby="titulo-amostra">
    <div class="barra"><span id="titulo-amostra"></span><button type="button" data-zoom>Ampliar</button>
    <button type="button" data-fechar aria-label="Fechar">${icone('fechar')}</button></div>
    <div class="papel" tabindex="0"><img alt=""></div>
  </dialog>
  `;
}
