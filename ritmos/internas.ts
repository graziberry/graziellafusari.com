import { arte, foto, fotoReal, link, rotulo, wa } from './elementos';
import { dados, email } from './dados';

const almanaque = '/alquimia-dos-ritmos/';

function faixa(texto: string): string {
  return `<aside class="faixa alternada">
    <div class="envoltura">
      ${arte('estacao')}
      <div>
        <p>${texto}</p>
        ${link('Conheça A Alquimia dos Ritmos', almanaque, 'texto')}
      </div>
    </div>
  </aside>`;
}

function fecho(titulo: string, botao: string, tipo: 'homepage' | 'perfumery' | 'therapy'): string {
  const atendimento = tipo === 'perfumery' ? '' : 'Atendimento exclusivamente online. ';
  return `<section class="secao fecho centro">
    <div class="leitura">
      <h2>${titulo}</h2>
      <div class="acoes">${wa(botao, tipo)}</div>
      <p class="pequeno">${atendimento}Veja também <a href="/cuidados-e-limites/">Cuidados e limites</a>.</p>
    </div>
  </section>`;
}

function lar(): string {
  return `<section class="hero interno">
    <div class="envoltura dupla">
      <div>
        ${rotulo('ALQUIMIA DO LAR · ARQUITETURA HOLÍSTICA')}
        <h1>Sua casa respira com você.</h1>
        <p>No inverno, a casa nos recolhe. No verão, se abre para a luz. Ela guarda nossas memórias, nossos hábitos e, às vezes, nossos cansaços. Na Alquimia do Lar, eu olho para o seu espaço como arquiteta e como alguém que sente os lugares: a luz, o som, a circulação, os materiais, as plantas e também a dimensão simbólica e energética de cada ambiente.</p>
        <div class="acoes">${wa('Conversar sobre a minha casa', 'architecture')}</div>
      </div>
      ${foto('outono')}
    </div>
  </section>

  <section class="secao alternada" aria-label="Dois caminhos" id="modalidades">
    <div class="envoltura cartoes dois">
      <article id="consultoria">
        <h2>Consultoria de Arquitetura Holística</h2>
        <p>Para transformar o que você já tem, sem obra. Reorganização dos ambientes, cores, iluminação, móveis (aproveitando os que você deseja manter), materiais, plantas e harmonização. Você recebe as recomendações em etapas, para realizar no seu tempo e no seu orçamento.</p>
        <div class="acoes">${wa('Quero uma consultoria', 'consulting', true)}</div>
      </article>
      <article id="projeto-integral">
        <h2>Projeto Integral</h2>
        <p>Para reformas e construções. Projeto arquitetônico ou de interiores em que conforto, natureza, sentidos e harmonização participam desde o primeiro traço. Etapas e entregas são combinadas antes de começar.</p>
        <div class="acoes">${wa('Quero falar sobre um projeto', 'project', true)}</div>
      </article>
    </div>
  </section>

  <section class="secao">
    <div class="envoltura dupla">
      <div>
        ${rotulo('UM EXEMPLO')}
        <h2>Um quarto, uma proposta inteira</h2>
        <p>Num quarto, eu observo a posição da cama, a luz para dormir e para despertar, os sons, a temperatura, os tecidos, as cores e o contato com a natureza. Observo também o que aquele espaço significa para você e o que ele pede energeticamente. Você recebe uma proposta única, com prioridades e justificativas, separando com clareza o que é técnico e o que vem das tradições.</p>
      </div>
      ${foto('inverno')}
    </div>
  </section>

  <section class="secao alternada" id="fundamentos">
    <div class="leitura">
      ${rotulo('OS SABERES')}
      <h2>O que orienta o meu olhar</h2>
      <div class="acordeao">
        <details>
          <summary>Arquitetura e design de interiores</summary>
          <p>Dão base à análise do imóvel e às decisões sobre layout, funcionalidade, proporções, acessibilidade, ergonomia, iluminação, ventilação, acústica, conforto térmico e materiais.</p>
        </details>
        <details>
          <summary>Neuroarquitetura e Psicologia Ambiental</summary>
          <p>Ajudam a compreender a experiência de habitar: segurança, intimidade, estímulos, sons, privacidade, memória, identidade e hábitos, respeitando as diferenças de cada pessoa.</p>
        </details>
        <details>
          <summary>Biofilia</summary>
          <p>Fortalece o contato com a natureza: luz natural, vegetação, vistas, texturas e materiais naturais.</p>
        </details>
        <details>
          <summary>Feng Shui</summary>
          <p>Uma leitura tradicional das formas, do entorno, da orientação e da relação entre os espaços.</p>
        </details>
        <details>
          <summary>Geobiologia do Habitat</summary>
          <p>Atenção a fatores físicos do lugar, como ventilação e umidade, e a interpretações tradicionais sobre o terreno. O que exige medição técnica é encaminhado a profissionais competentes.</p>
        </details>
        <details id="harmonizacao">
          <summary>Harmonização energética</summary>
          <p>Integra a leitura dos ambientes, sempre combinada com você e apresentada na linguagem da tradição.</p>
        </details>
        <details>
          <summary>Antroposofia</summary>
          <p>A filosofia que orienta a minha compreensão do ser humano e dos ritmos da vida, e o modo como escuto quem vive na casa.</p>
        </details>
      </div>
    </div>
  </section>

  <section class="secao">
    <div class="envoltura">
      <div class="centro">
        ${rotulo('O PROCESSO')}
        <h2>Como acontece</h2>
      </div>
      <ol class="etapas" id="processo">
        <li><strong>Conversa:</strong> entendemos o seu momento e o que você deseja transformar.</li>
        <li><strong>Levantamento online:</strong> observo o espaço por meio de fotos e informações, a rotina e as percepções de quem vive ali.</li>
        <li><strong>Leitura:</strong> conforto, luz, som, materiais, natureza e a dimensão energética da casa.</li>
        <li><strong>Proposta:</strong> escolhas concretas e priorizadas, coerentes com a sua rotina.</li>
        <li><strong>Entrega e orientações:</strong> materiais visuais e caminhos para implementar. Acompanhamento, quando combinado.</li>
      </ol>
    </div>
  </section>

  ${faixa('No almanaque, a casa acompanha as estações: o canto aconchegante do inverno com a chama de Héstia, as cores e as flores solares do verão.')}
  ${fecho('Que ambiente da sua casa está pedindo um novo ritmo?', 'Conversar pelo WhatsApp', 'homepage')}`;
}

function sentidos(): string {
  return `<section class="hero interno">
    <div class="envoltura dupla">
      <div>
        ${rotulo('ALQUIMIA DOS SENTIDOS · PERFUMARIA BOTÂNICA E ANCESTRAL')}
        <h1>Um aroma é uma memória que ainda não aconteceu.</h1>
        <p>Foi pelo olfato que eu sempre entendi o mundo. Há cerca de sete anos, estudo e crio com flores, resinas, madeiras e especiarias. Para mim, cada estação tem um perfume: os cítricos e o alecrim do verão, o vetiver e o cedro do outono, o olíbano e a mirra do inverno, as flores e os verdes da primavera.</p>
        <div class="acoes">${wa('Conversar sobre um perfume', 'perfumery')}</div>
      </div>
      ${fotoReal('tintura', true)}
    </div>
  </section>

  <section class="secao alternada" aria-label="O que eu crio">
    <div class="envoltura cartoes dois">
      <article>
        ${foto('capa')}
        <h2>Perfume pessoal</h2>
        <p>Um perfume criado a partir da escuta: suas memórias, o que você aprecia, o que prefere evitar e o momento que está vivendo.</p>
      </article>
      <article>
        ${foto('verao')}
        <h2>Aroma para a casa</h2>
        <p>Uma composição para um ambiente, pensada junto com a sua casa e com o que você deseja sentir nela.</p>
      </article>
    </div>
  </section>

  <section class="secao">
    <div class="leitura centro">
      ${rotulo('DA PLANTA À COMPOSIÇÃO')}
      <p>Óleos essenciais, tinturas botânicas, flores, madeiras, resinas e especiarias. Cada matéria-prima tem uma origem, uma história e uma textura olfativa. A pesquisa botânica faz parte de cada criação.</p>
    </div>
    <div class="envoltura">
      <div class="galeria">
        ${foto('primavera')}
        ${foto('outono')}
        ${foto('inverno')}
      </div>
    </div>
  </section>

  <section class="secao">
    <div class="envoltura dupla">
      ${fotoReal('caderno')}
      <div>${rotulo('O PROCESSO')}
      <h2>Como acontece</h2>
      <p>Conversamos sobre preferências, sensibilidades e o uso que você imagina. A partir disso, crio a composição e combino com você as orientações de uso. Uma matéria-prima natural não é adequada a todas as pessoas, por isso as sensibilidades vêm sempre antes da criação.</p></div>
    </div>
  </section>

  ${faixa('No almanaque, cada estação tem suas cores, suas plantas e seus aromas.')}
  ${fecho('Que história você gostaria de contar em forma de aroma?', 'Conversar sobre um perfume', 'perfumery')}`;
}

function alma(): string {
  return `<section class="secao alma centro">
    <div class="leitura">
      ${arte('inverno')}
      ${rotulo('ALQUIMIA DA ALMA · ATENDIMENTOS INTEGRATIVOS')}
      <h1>Nem todo processo começa na casa.</h1>
      <p>Às vezes, o que pede cuidado é um momento de transição, uma busca de sentido, um inverno interior. No almanaque eu escrevo que é preciso coragem para olhar para dentro, como quem vai até a cabana de Baba Yaga. Mas também é preciso calor e acolhimento para atravessar. A Alquimia da Alma é esse espaço.</p>
      <p>Começamos com uma conversa de escuta. A partir dela, escolhemos juntas a prática que faz sentido para você.</p>
      <div class="acoes">${wa('Agendar uma conversa', 'therapy')}</div>
    </div>
  </section>

  <section class="secao alma alternada">
    <div class="envoltura">
      <div class="centro">${rotulo('AS PRÁTICAS')}</div>
      <div class="cartoes tres">
        <article>
          <h2>Ferramentas de Access Consciousness®</h2>
          <p>Perguntas e ferramentas voltadas à percepção de novas possibilidades e à experiência pessoal.</p>
        </article>
        <article>
          <h2>Radiestesia</h2>
          <p>Leitura simbólica e energética com instrumentos radiestésicos, a partir de um tema combinado com você.</p>
        </article>
        <article>
          <h2>Mesa radiônica</h2>
          <p>Prática energética com gráficos e símbolos, a partir de uma intenção conversada com você.</p>
        </article>
      </div>
      <p class="leitura centro">Tudo é explicado antes de começar, com respeito às suas crenças e aos seus limites. As práticas são experiências de cuidado energético e espiritual e não substituem acompanhamento de saúde.</p>
    </div>
  </section>

  ${fecho('O que você deseja cuidar neste momento?', 'Agendar uma conversa', 'therapy')}`;
}

function historia(): string {
  return `<article class="secao historia">
    <div class="leitura">
      ${rotulo('MINHA HISTÓRIA')}
      <h1>Minha história começou muito antes de virar trabalho</h1>
      <p>Desde criança, sinto os lugares de forma intensa. O som de uma casa, a textura de uma parede, o cheiro de um quarto, tudo isso sempre me disse muito.</p>
      <p>Aos quinze anos, a antroposofia entrou na minha vida, dentro de casa, por meio do meu pai, médico antroposófico. Foi ali que nasceu o olhar que me acompanha há mais de trinta anos: o ser humano e a natureza não se separam.</p>
      ${fotoReal('tintura')}
      <p>Escolhi a arquitetura e o urbanismo, e depois a gestão ambiental. Aprendi a projetar espaço, luz, circulação e materiais, e a pensar no ambiente construído como parte da natureza.</p>
      <p>Quando meu filho nasceu, a pedagogia Waldorf passou a fazer parte da nossa casa e da nossa escola, e também do homeschooling. Foi vivendo os ritmos em família que eu entendi, na prática, o quanto eles mudam a disposição, o cansaço e a harmonia de um lar. Desde então, oriento outras famílias nesse caminho.</p>
      ${fotoReal('caderno')}
      <p>O olfato me levou à perfumaria. Há cerca de sete anos, estudo e crio com matérias-primas botânicas, e hoje me dedico à perfumaria botânica e ancestral. Ao longo da vida, caminhei também por ordens iniciáticas, oráculos, mitologia, simbolismo e saberes ancestrais.</p>
      <p class="destaque">Por muitos anos, carreguei esses caminhos como se fossem vários.</p>
      <p>Um dia, organizando tudo o que eu tinha estudado e vivido, percebi que eles sempre falaram a mesma língua: a do ritmo. Assim nasceu A Alquimia dos Ritmos. Não como uma ideia nova, mas como o nome de algo que sempre esteve aqui.</p>
      ${arte('estacao')}
      <div class="acoes">
        ${link('Conheça o almanaque', almanaque, 'botao')}
        ${wa('Converse comigo', 'homepage', true)}
      </div>
    </div>
  </article>`;
}

function contato(): string {
  return `<section class="secao contato centro">
    <div class="leitura">
      ${arte('estacao')}
      ${rotulo('CONTATO')}
      <h1>Vamos conversar sobre o seu momento?</h1>
      <p>Pode ser sobre a sua casa, sobre um aroma ou sobre você. Conte em poucas palavras o que está vivendo, e eu ajudo a encontrar o caminho que faz sentido. Cada caminho pode ser contratado sozinho.</p>
      <div class="acoes">${wa('Chamar no WhatsApp', 'homepage')}</div>
      <div class="email">
        <a href="mailto:${email}">${email}</a>
        <button type="button" class="copiar" data-copiar aria-live="polite">Copiar e-mail</button>
      </div>
      <p><a href="${dados.instagram}" target="_blank" rel="noopener">@graziellafusari</a></p>
      <p class="pequeno">Atendimento exclusivamente online.</p>
    </div>
  </section>`;
}

function cuidados(): string {
  return `<article class="secao cuidados">
    <div class="leitura">
      <h1>Cuidados e limites</h1>
      <p>Acredito que o cuidado começa pela clareza. Por isso, reúno aqui o que é importante você saber.</p>
      <h2>Cada caminho é independente.</h2>
      <p>Alquimia do Lar, dos Sentidos e da Alma podem ser contratados separadamente. Nenhum exige o outro.</p>
      <h2>Técnica e tradição são identificadas.</h2>
      <p>Nas propostas de arquitetura, deixo claro o que é critério técnico e o que vem de tradições como o Feng Shui, a Geobiologia e a harmonização energética. A tradição espiritual não é apresentada como comprovação científica.</p>
      <h2>Saúde em primeiro lugar.</h2>
      <p>As práticas integrativas, espirituais e aromáticas são experiências de cuidado e não substituem diagnóstico ou tratamento médico ou psicológico.</p>
      <h2>Aromas e plantas pedem atenção.</h2>
      <p>Uma matéria-prima natural não é adequada a todas as pessoas. Sensibilidades, alergias, gestação e a convivência com crianças e animais são sempre conversadas antes.</p>
      <h2>Tudo é combinado antes.</h2>
      <p>Escopo, entregas, prazos e valores são definidos antes de qualquer trabalho começar.</p>
      <h2>Sobre o almanaque.</h2>
      <p>As práticas do almanaque A Alquimia dos Ritmos são propostas de autocuidado e contemplação, com orientações de segurança para velas, incensos, óleos essenciais, banhos e plantas.</p>
    </div>
  </article>`;
}

const paginas: Record<number, () => string> = {
  3: lar,
  4: sentidos,
  5: alma,
  6: historia,
  7: contato,
  8: cuidados,
};

export function internas(id: number): string {
  const pagina = paginas[id];
  if (!pagina) throw new RangeError(`Página interna inválida: ${id}`);
  return pagina();
}
