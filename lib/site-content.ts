import { architectureOfferings, editorialFaq } from "@/lib/editorial-content";
import type { LucideIcon } from "lucide-react";
import {
  Armchair,
  Brain,
  CheckCircle2,
  ClipboardList,
  Flower2,
  HeartHandshake,
  Home,
  Leaf,
  Map,
  MessageCircle,
  MoveRight,
  Recycle,
  Sparkles,
  SunMedium,
  Wind,
} from "lucide-react";
import { serviceRoutes } from "@/lib/seo";
import { whatsappHref } from "@/lib/whatsapp";

export const contactEmail = "contato@graziellafusari.com";

export const navLinks = [
  { href: "/", label: "Início" },
  { href: serviceRoutes.architecture, label: "Arquitetura Holística" },
  { href: serviceRoutes.perfumery, label: "Perfumaria Natural" },
  { href: serviceRoutes.therapy, label: "Atendimentos Integrativos" },
  { href: "/sobre", label: "Sobre" },
  { href: "/contato", label: "Contato" },
];

export const serviceNavLinks = [
  {
    href: serviceRoutes.architecture,
    label: "Arquitetura Holística",
    microcopy: "Ambientes que cuidam",
  },
  {
    href: serviceRoutes.perfumery,
    label: "Perfumaria Natural",
    microcopy: "Aromas e rituais sensoriais",
  },
  {
    href: serviceRoutes.therapy,
    label: "Atendimentos Integrativos",
    microcopy: "Cuidado energético e pessoal",
  },
];

export const serviceOverviewCards = [
  {
    title: "Arquitetura Holística",
    summary: "Consultoria de Arquitetura Holística e Projeto Integral, com conforto, funcionalidade e harmonização integrada.",
    description: "A Consultoria de Arquitetura Holística e o Projeto Integral são orientados pelo conforto, pela funcionalidade, pela experiência sensorial e pela relação entre pessoa e ambiente. Neuroarquitetura, Psicologia Ambiental, Biofilia, Feng Shui, Geobiologia e harmonização energética ampliam essa leitura, com recomendações adequadas a cada projeto, com ou sem reforma.",
    cta: "Conhecer Arquitetura Holística",
    href: serviceRoutes.architecture,
    featured: true,
    icon: Home,
  },
  {
    title: "Perfumaria Natural e Terapêutica",
    summary: "Criações e experiências olfativas com matérias-primas botânicas, memória, sensibilidade e expressão pessoal.",
    description: "Criações e experiências olfativas com matérias-primas botânicas, nas quais o aroma é uma linguagem de memória, sensibilidade e expressão pessoal — para a pessoa e, quando desejado, para os lugares.",
    cta: "Conhecer Perfumaria",
    href: serviceRoutes.perfumery,
    featured: false,
    icon: Flower2,
  },
  {
    title: "Atendimentos Integrativos",
    summary: "Um espaço de atenção individual com recursos de cuidado energético e espiritual escolhidos em conjunto.",
    description: "Um espaço de atenção individual que pode incluir recursos de cuidado energético e espiritual conforme a necessidade, a formação profissional e a proposta combinada. Não é necessário realizar uma consultoria de arquitetura para participar.",
    cta: "Conhecer Atendimentos",
    href: serviceRoutes.therapy,
    featured: false,
    icon: HeartHandshake,
  },
];

export const careSignals = [
  "o ambiente parece pesado, parado ou sem vida",
  "você não descansa bem em casa",
  "a decoração não combina mais com quem você é",
  "há excesso de objetos, memórias ou desordem",
  "os espaços não fluem na rotina",
  "você sente vontade de mudar, mas não sabe por onde começar",
  "sua casa não acompanha a fase que você está vivendo",
];

export const methodLayers: Array<{ icon: LucideIcon; title: string; text: string }> = [
  {
    icon: Armchair,
    title: "Arquitetura e funcionalidade",
    text: "A formação de arquiteta orienta layout, ergonomia, luz, circulação, materiais e soluções adequadas ao uso e à rotina.",
  },
  {
    icon: Sparkles,
    title: "Energia do ambiente",
    text: "Feng Shui, Geobiologia do Habitat e harmonização energética integram a leitura do espaço às decisões arquitetônicas, ambientais e sensoriais.",
  },
  {
    icon: Leaf,
    title: "Natureza e sustentabilidade",
    text: "Biofilia e Gestão Ambiental orientam a conexão com a natureza, a escolha de materiais e o cuidado com os recursos e o ambiente construído.",
  },
  {
    icon: Brain,
    title: "Corpo, emoção e percepção",
    text: "Neuroarquitetura e Psicologia Ambiental informam escolhas de luz, cores, organização, privacidade e conforto a partir da percepção e dos hábitos de quem habita.",
  },
  {
    icon: SunMedium,
    title: "Filosofia de cuidado",
    text: "A Antroposofia inspira a escuta, o respeito aos ritmos e o cuidado com a vida. Participa da filosofia do trabalho, sem ser apresentada como técnica de projeto.",
  },
  {
    icon: Flower2,
    title: "Aroma e atmosfera",
    text: "Perfumaria natural, óleos essenciais e tinturas botânicas para criar uma dimensão olfativa coerente com a casa e com a pessoa.",
  },
];

export const consultingDeliverables = [
  "clareza sobre o que sua casa está pedindo agora",
  "orientações possíveis para trazer mais leveza e fluidez",
  "direção estética e sensorial coerente com o seu momento",
  "prioridades para transformar o ambiente sem excesso",
  "caminhos para aprofundar o processo quando fizer sentido",
];

export const processDeliverables = [
  "escuta do momento da casa e da pessoa",
  "percepção do que pesa, trava ou não acompanha mais a rotina",
  "direção de transformação com prioridades claras",
  "orientações aplicáveis ao nível de mudança escolhido",
  "encaminhamento para o serviço mais adequado quando necessário",
];

export const aboutFoundations = [
  "Arquitetura e interiores",
  "Pós-graduação em Gestão Ambiental",
  "Perfumaria natural",
  "Feng Shui tradicional",
  "Geobiologia do Habitat",
  "Biofilia e sustentabilidade",
  "Neuroarquitetura e Psicologia Ambiental",
  "Antroposofia como filosofia de cuidado",
  "Atendimentos energéticos complementares",
];

export const architectureFoundations = [
  "Arquitetura, função e layout",
  "Feng Shui tradicional",
  "Geobiologia do Habitat",
  "Biofilia e sustentabilidade",
  "Neuroarquitetura e Psicologia Ambiental",
  "Perfumaria natural",
];

export const serviceDecisionCards = [
  {
    title: "Quero mudar minha casa",
    destination: "Arquitetura Holística",
    text: "Para reorganizar, harmonizar e transformar ambientes, com ou sem reforma.",
    href: serviceRoutes.architecture,
  },
  {
    title: "Quero transformar visual, energia e sensação do ambiente",
    destination: "Consultoria de Arquitetura Holística ou Projeto Integral",
    text: "Para quem deseja aprofundar layout, decoração, materiais, atmosfera e funcionalidade.",
    href: serviceRoutes.architecture,
  },
  {
    title: "Quero um aroma personalizado ou uma atmosfera olfativa",
    destination: "Perfumaria Natural",
    text: "Para criar uma composição natural conectada à pessoa, à casa e à intenção do espaço.",
    href: serviceRoutes.perfumery,
  },
  {
    title: "Sinto que a questão está mais em mim do que na casa",
    destination: "Atendimentos Integrativos",
    text: "Para processos pessoais de escuta, clareza e reorganização interna.",
    href: serviceRoutes.therapy,
  },
  {
    title: "Não sei por onde começar",
    destination: "Conversa inicial pelo WhatsApp",
    text: "A conversa inicial ajuda a entender o caminho mais adequado para o seu momento.",
    href: null,
  },
];

export const serviceComparisonCards = [
  {
    title: "Consultoria de Arquitetura Holística",
    forWhom: "Para quem deseja adequar os ambientes respeitando sua história, suas necessidades e seu momento de vida.",
    focus: "estética, funcionalidade, conforto e bem-estar, com adequações graduais que respeitam seu orçamento.",
  },
  {
    title: "Projeto Integral",
    forWhom: "Para quem vai reformar, construir ou começar um espaço desde o início.",
    focus: "projeto arquitetônico ou de interiores com escopo e detalhamento próprios.",
  },
  {
    title: "Perfumaria Natural e Terapêutica",
    forWhom: "Para quem deseja uma criação ou experiência olfativa personalizada.",
    focus: "matérias-primas botânicas, memória e expressão pessoal.",
  },
  {
    title: "Atendimentos Integrativos",
    forWhom: "Para quem procura atenção individual e cuidado energético ou espiritual.",
    focus: "escuta, consentimento e respeito ao momento da pessoa.",
  },
];

export const faqItems = editorialFaq;

export const architectureServices = architectureOfferings;

export const homePillars = [
  {
    icon: Home,
    title: "Arquitetura Holística",
    text: "Um olhar para a casa como espaço vivo, unindo função, beleza, energia e sensorialidade para tornar os ambientes mais conscientes, acolhedores e coerentes com quem vive ali.",
    href: serviceRoutes.architecture,
    cta: "Conhecer a Consultoria de Arquitetura Holística",
    featured: true,
  },
  {
    icon: Flower2,
    title: "Perfumaria Natural",
    text: "A dimensão olfativa do cuidado. Aromas naturais, óleos essenciais e tinturas botânicas criam atmosferas que favorecem presença, acolhimento, memória e intenção no espaço.",
    href: serviceRoutes.perfumery,
    cta: "Conhecer criações olfativas",
  },
  {
    icon: HeartHandshake,
    title: "Atendimentos Integrativos",
    text: "Um serviço independente de cuidado individual para momentos de transição, sobrecargas e processos pessoais de escuta e reorganização interna.",
    href: serviceRoutes.therapy,
    cta: "Agendar atendimento individual",
  },
];

export const therapyResources = [
  "mesa radiônica",
  "ferramentas de Access Consciousness®",
  "radiestesia",
  "outros recursos integrativos alinhados ao processo",
];

export const perfumeryApplications = [
  "aroma para acolhimento",
  "aroma para clareza e foco",
  "aroma para limpeza e renovação energética",
  "aroma para descanso",
  "aroma para vitalidade",
  "assinatura olfativa para ambientes",
];

export const processSteps = [
  {
    icon: ClipboardList,
    title: "Conversa inicial",
    text: "Entendimento do momento de vida, incômodos, rotina, desejos, necessidades práticas e sensação atual da casa.",
  },
  {
    icon: Map,
    title: "Leitura do ambiente",
    text: "Análise de luz, circulação, usos, organização, fluxos, excessos, vazios, memórias, pontos de acolhimento e leitura energética do espaço.",
  },
  {
    icon: SunMedium,
    title: "Direção estética e sensorial",
    text: "Definição de atmosfera, cores, materiais, objetos, plantas, aromas naturais, prioridades e ajustes possíveis com ou sem reforma.",
  },
  {
    icon: CheckCircle2,
    title: "Plano de ação",
    text: "Entrega organizada com recomendações práticas, prioridades, caminhos de implantação e orientações para que a mudança aconteça com clareza.",
  },
];

export const contactPaths = [
  {
    icon: MessageCircle,
    title: "WhatsApp",
    text: "Agendar conversa pelo WhatsApp",
    href: whatsappHref,
  },
  {
    icon: MoveRight,
    title: "Orientação",
    text: "Quero entender qual serviço é ideal para mim",
    href: whatsappHref,
  },
  {
    icon: Wind,
    title: "Atendimento",
    text: "Online e presencial sob consulta",
    href: null,
  },
];

export const moodboard = [
  { label: "Off-white", color: "bg-surface" },
  { label: "Creme", color: "bg-cream" },
  { label: "Areia", color: "bg-sand" },
  { label: "Terracota", color: "bg-terracotta" },
  { label: "Sálvia", color: "bg-sage" },
  { label: "Blush", color: "bg-blush" },
  { label: "Madeira", color: "bg-warm-beige" },
  { label: "Marrom", color: "bg-brown" },
];

export const architectureHighlights = [
  { icon: Armchair, text: "função, fluxo e organização" },
  { icon: Sparkles, text: "beleza com sentido" },
  { icon: Recycle, text: "natureza, energia e atmosfera sensorial" },
];
