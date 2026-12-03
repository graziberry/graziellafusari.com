import type { Metadata } from "next";
import { ArrowRight, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ContactCTA } from "@/components/ContactCTA";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceOverviewCards } from "@/components/ServiceOverviewCards";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { faqItems } from "@/lib/site-content";
import { canonicalRoutes, createFaqJsonLd, createPageMetadata, DEFAULT_DESCRIPTION } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Graziella Fusari | Arquitetura Holística e Cuidado Integrativo",
  absoluteTitle: true,
  description: DEFAULT_DESCRIPTION,
  path: canonicalRoutes.home,
});

export default function HomePage() {
  return (
    <PageShell>
      <JsonLd data={createFaqJsonLd(faqItems)} />
      <section className="bg-surface">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-[1.1fr_0.9fr]">
          <div className="px-5 py-12 md:px-8 md:py-16 lg:pr-12">
            <p className="text-xs font-bold uppercase leading-6 tracking-[0.16em] text-light-brown">
              Arquitetura Holística • Cuidado Integrativo
            </p>
            <h1 className="mt-5 max-w-2xl font-heading text-4xl font-semibold leading-[1.05] text-brown md:text-5xl lg:text-[3.4rem]">
              Espaços que acolhem. Cuidado que considera você por inteiro.
            </h1>
            <div className="mt-6 max-w-2xl space-y-5 text-sm leading-7 text-light-brown md:text-base md:leading-8">
              <p>
                A forma como habitamos, sentimos e nos relacionamos com os lugares faz parte da nossa vida. Meu
                trabalho une a base técnica da arquitetura à atenção ao corpo, aos sentidos, à natureza e à maneira
                como cada pessoa vive seu espaço. Essa visão também acolhe a dimensão energética e espiritual que
                acompanha minha trajetória.
              </p>
              <p>
                Atuo com Arquitetura Holística, por meio da consultoria e do Projeto Integral que integram conforto, funcionalidade,
                experiência sensorial, conexão com a natureza e harmonização dos ambientes. Também trabalho com
                perfumaria natural e terapêutica e atendimentos integrativos. São expressões diferentes de uma mesma
                filosofia: cuidar de pessoas e espaços com conhecimento, sensibilidade e respeito à individualidade.
              </p>
            </div>
            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <Link href={canonicalRoutes.services} className="cta-on-dark inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brown px-6 py-4 text-center text-xs font-bold transition hover:bg-terracotta focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brown">
                Conheça os serviços <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <WhatsAppLink messageKey="homepage" eventNames={["whatsapp_click", "schedule_click"]}
                tracking={{page_path: "/", service_name: "general", cta_label: "Converse comigo"}}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-brown px-6 py-4 text-center text-xs font-bold text-brown transition hover:bg-background">
                <MessageCircle size={16} aria-hidden="true" /> Converse comigo
              </WhatsAppLink>
            </div>
          </div>
          <div className="relative min-h-[320px] md:min-h-[420px] lg:min-h-full">
            <Image src="/hero-interior.webp" alt="Ambiente residencial com luz natural, vegetação, madeira e tecidos em tons naturais"
              fill priority sizes="(min-width: 1280px) 576px, (min-width: 1024px) 45vw, 100vw" className="object-cover object-[25%_center]" />
          </div>
        </div>
      </section>

      <section className="py-18 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[0.9fr_1.1fr] md:px-8">
          <SectionHeading eyebrow="Meu olhar" title="O cuidado começa quando olhamos além da aparência." />
          <div className="space-y-5 text-sm leading-8 text-light-brown md:text-base">
            <p>Uma casa precisa funcionar bem: oferecer circulação, iluminação, ventilação, ergonomia e conforto.
              Mas a experiência de habitar não se resume à planta baixa. A luz que entra pela manhã, os sons do
              entorno, o contato com materiais e plantas, as memórias e os hábitos também participam da relação com o lugar.</p>
            <p>Meu olhar reúne a prática da arquitetura, os estudos sobre percepção e comportamento, a conexão com a
              natureza e tradições de leitura e harmonização dos ambientes. A Antroposofia influencia minha compreensão
              do ser humano; a espiritualidade faz parte da minha trajetória. Cada decisão de projeto nasce da
              observação do espaço e da escuta de quem o habita.</p>
            <Link href={canonicalRoutes.about} className="inline-flex min-h-11 items-center gap-2 font-semibold text-brown underline underline-offset-4">
              Conheça minha trajetória <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-surface py-18 md:py-24" id="servicos">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading eyebrow="Caminhos de cuidado" title="Por onde você gostaria de começar?" />
          <div className="mt-10"><ServiceOverviewCards /></div>
          <p className="mt-8 max-w-4xl border-l-2 border-sage pl-5 text-sm leading-7 text-light-brown">
            A harmonização faz parte da Consultoria de Arquitetura Holística e do Projeto Integral. Perfumaria e atendimentos
            individuais são serviços próprios, sem contratação obrigatória vinculada ao projeto arquitetônico.
          </p>
        </div>
      </section>

      <section className="bg-brown py-18 text-surface md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[0.9fr_1.1fr] md:px-8">
          <SectionHeading eyebrow="Habitar com consciência" title="Mais do que escolher móveis ou cores, é compreender a vida que acontece no espaço." tone="light" />
          <div className="space-y-5 text-sm leading-8 text-surface/85 md:text-base">
            <p>Em uma consultoria, começo pela escuta e pela observação: como o ambiente é usado, o que incomoda,
              o que acolhe e quais mudanças são desejadas. Analiso circulação, ergonomia, luz, acústica, temperatura,
              materiais, qualidade do ar e necessidades de cada pessoa. Também considero as respostas sensoriais e
              emocionais ao espaço, a presença da natureza e as leituras tradicionais de Feng Shui, Geobiologia e
              harmonização energética. Nenhum desses saberes substitui os outros; eles são considerados com papéis e limites distintos.</p>
            <p>A proposta transforma essa análise em escolhas concretas: reorganização de ambientes, iluminação,
              cores, mobiliário, materiais, elementos naturais e orientações de harmonização, de acordo com a modalidade
              contratada. A arquitetura conduz as soluções; a sensibilidade ajuda a compreender quem irá vivê-las.</p>
            <Link href={canonicalRoutes.architecture} className="inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">
              Saiba como funciona a consultoria <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-surface py-18 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[0.9fr_1.1fr] md:px-8">
          <SectionHeading eyebrow="Prazer, sou Graziella" title="Uma trajetória guiada pela sensibilidade, pela natureza e pelo cuidado." />
          <div className="space-y-5 text-sm leading-8 text-light-brown md:text-base">
            <p>Sou arquiteta, perfumista natural e terapêutica e atuo com práticas integrativas. Minha relação com a
              espiritualidade e com a Antroposofia está presente desde a juventude e influencia a forma como compreendo
              o ser humano e sua relação com o ambiente.</p>
            <p>Sempre percebi os espaços de maneira intensa, especialmente pelos sons, texturas e cheiros. Foi também
              meu olfato apurado que despertou o desejo de aprofundar meus estudos em perfumaria natural. Hoje, esses
              caminhos se encontram numa mesma filosofia de atenção às pessoas e aos ambientes, sem perder a identidade própria de cada serviço.</p>
            <Link href={canonicalRoutes.about} className="inline-flex min-h-11 items-center gap-2 font-semibold text-brown underline underline-offset-4">
              Leia minha história <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-18 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading eyebrow="Para esclarecer" title="Perguntas frequentes" />
          <div className="mt-10 divide-y divide-line">
            {faqItems.map((item) => (
              <details key={item.question} className="group py-5">
                <summary className="cursor-pointer rounded-sm py-2 font-heading text-2xl font-semibold leading-tight text-brown focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brown">{item.question}</summary>
                <p className="mt-4 max-w-4xl text-sm leading-8 text-light-brown md:text-base">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <ContactCTA title="Qual espaço — ou aspecto da sua vida — você deseja cuidar neste momento?"
        text="Podemos conversar para compreender sua necessidade e identificar qual serviço corresponde melhor ao que você procura, sem compromisso de contratar outras etapas."
        cta="Conversar pelo WhatsApp" secondaryCta="Explorar os serviços" page="/" service="general" whatsappMessageKey="homepage" analyticsEvents={["whatsapp_click"]} />
    </PageShell>
  );
}
