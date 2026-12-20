export const paginas = [
  {
    "id": 1,
    "slug": "/",
    "title": "Graziella Fusari | Alquimia dos Ritmos: casa, aromas e ciclos da natureza",
    "description": "Arquitetura holística, perfumaria botânica e cuidado integrativo guiados pela antroposofia e pelos ritmos da natureza. Conheça o almanaque A Alquimia dos Ritmos.",
    "name": "Início"
  },
  {
    "id": 2,
    "slug": "/alquimia-dos-ritmos/",
    "title": "A Alquimia dos Ritmos | Almanaque 2027 dos ciclos da natureza e da alma",
    "description": "Almanaque 2027 para o hemisfério sul: calendário lunar, estações, deusas, aromas, alimentação e rituais de autocuidado à luz da antroposofia. Por Graziella Fusari.",
    "name": "Alquimia dos Ritmos"
  },
  {
    "id": 3,
    "slug": "/alquimia-do-lar/",
    "title": "Alquimia do Lar | Arquitetura holística com Graziella Fusari",
    "description": "Consultoria de arquitetura holística e Projeto Integral: conforto, luz, natureza, sentidos e harmonização dos ambientes, com ou sem reforma.",
    "name": "Alquimia do Lar"
  },
  {
    "id": 4,
    "slug": "/alquimia-dos-sentidos/",
    "title": "Alquimia dos Sentidos | Perfumaria botânica e ancestral",
    "description": "Perfumes pessoais e aromas para a casa criados com flores, resinas, madeiras e especiarias. Perfumaria botânica e ancestral com Graziella Fusari.",
    "name": "Alquimia dos Sentidos"
  },
  {
    "id": 5,
    "slug": "/alquimia-da-alma/",
    "title": "Alquimia da Alma | Atendimentos integrativos com Graziella Fusari",
    "description": "Um espaço de escuta e cuidado para o seu momento interior, com Access Consciousness®, radiestesia e mesa radiônica.",
    "name": "Alquimia da Alma"
  },
  {
    "id": 6,
    "slug": "/sobre/",
    "title": "Graziella Fusari | Minha história",
    "description": "Arquiteta, perfumista botânica e ancestral e mãe Waldorf. Mais de trinta anos de antroposofia e o nascimento da Alquimia dos Ritmos.",
    "name": "Minha história"
  },
  {
    "id": 7,
    "slug": "/contato/",
    "title": "Contato | Graziella Fusari",
    "description": "Converse com Graziella Fusari pelo WhatsApp ou por e-mail sobre arquitetura holística, perfumaria botânica ou atendimentos integrativos.",
    "name": "Contato"
  },
  {
    "id": 8,
    "slug": "/cuidados-e-limites/",
    "title": "Cuidados e limites | Graziella Fusari",
    "description": "Como funcionam os atendimentos de Graziella Fusari: independência dos serviços, técnica e tradição, saúde e cuidados com aromas e plantas.",
    "name": "Cuidados e limites"
  }
];

export const destinoAntigo: Record<string,string> = {
  "/arquitetura-terapeutica/": "/alquimia-do-lar/",
  "/perfumaria-terapeutica/": "/alquimia-dos-sentidos/",
  "/terapias-individuais/": "/alquimia-da-alma/",
  "/servicos/": "/",
  "/processo/": "/alquimia-do-lar/",
  "/servicos/arquitetura-terapeutica/": "/alquimia-do-lar/",
  "/servicos/perfumaria-terapeutica/": "/alquimia-dos-sentidos/",
  "/servicos/atendimentos-terapeuticos-individuais/": "/alquimia-da-alma/"
};

export const dados = {
  preco: "37,00",
  pagamento: "https://pay.hotmart.com/X109054823Y",
  instagram: "https://www.instagram.com/graziellafusari/",
  garantia: "Você tem 7 dias de garantia pela Hotmart."
};
export const dominio = "https://graziellafusari.com";
export const compartilhamento = dominio + "/ritmos/arte/compartilhar.jpg";
export const email = "contato@graziellafusari.com";
export const pagina = (id: number) => paginas[id-1];
