import type { Metadata } from "next";
import Link from "next/link";
import { Check, MessageCircle } from "lucide-react";
import { ArchitectureConsulting } from "@/components/ArchitectureConsulting";
import { ContactCTA } from "@/components/ContactCTA";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { architectureConsulting, architecturePerspectives, integralProject } from "@/lib/editorial-content";
import { canonicalRoutes, createBreadcrumbJsonLd, createPageMetadata, createServiceJsonLd } from "@/lib/seo";

const pageTitle = "Arquitetura Holística";
const pageDescription = "Consultoria de Arquitetura Holística e Projeto Integral para integrar funcionalidade, conforto, estética e harmonização dos ambientes.";

export const metadata: Metadata = createPageMetadata({ title: pageTitle, description: pageDescription, path: canonicalRoutes.architecture });

export default function ArquiteturaTerapeuticaPage() {
  return (
    <PageShell>
      <JsonLd data={[
        createServiceJsonLd({name: architectureConsulting.title, description: architectureConsulting.description, path: `${canonicalRoutes.architecture}#consultoria`}),
        createServiceJsonLd({name: integralProject.title, description: integralProject.description, path: `${canonicalRoutes.architecture}#projeto-integral`}),
        createBreadcrumbJsonLd([{name: "Início", path: canonicalRoutes.home}, {name: pageTitle, path: canonicalRoutes.architecture}]),
      ]} />
      <PageHero eyebrow="Arquitetura Holística" title="Arquitetura Holística: espaços pensados para a vida em sua totalidade."
        subtitle="Arquitetura e interiores com fundamento técnico e visão ampliada do habitar. Conforto, funcionalidade, percepção ambiental, natureza e harmonização orientam uma proposta integrada para cada espaço." />
      <div id="modalidades" className="scroll-mt-24">
        <ArchitectureConsulting />
      </div>
      <section id="projeto-integral" className="scroll-mt-24 py-18 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[0.8fr_1.2fr] md:px-8">
          <SectionHeading eyebrow="Um serviço separado" title={integralProject.title} subtitle={integralProject.description} />
          <div>
            <div className="space-y-5 text-sm leading-8 text-light-brown md:text-base">
              {integralProject.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <ul className="mt-6 space-y-3 text-sm leading-7 text-brown">
              {integralProject.items.map((item) => <li key={item} className="flex gap-3"><Check size={17} className="mt-1 shrink-0 text-sage" aria-hidden="true" /><span>{item}</span></li>)}
            </ul>
            <p className="mt-6 border-t border-line pt-5 text-sm leading-7 text-light-brown">{integralProject.ideal}</p>
            <WhatsAppLink messageKey="project" eventNames={["whatsapp_click", "service_cta_click"]}
              tracking={{page_path: "/arquitetura-terapeutica", service_name: integralProject.title, cta_label: integralProject.cta}}
              className="cta-on-dark mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brown px-6 py-4 text-center text-sm font-semibold transition hover:bg-ink">
              <MessageCircle size={17} className="shrink-0" aria-hidden="true" />{integralProject.cta}
            </WhatsAppLink>
          </div>
        </div>
      </section>
      <section id="fundamentos" className="scroll-mt-24 bg-surface py-18 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading eyebrow="Da análise às decisões" title="Os conhecimentos que orientam o projeto"
            subtitle="Cada casa tem uma realidade própria. Minha prática considera o que pode ser observado e transformado na arquitetura, o que cada pessoa sente ao habitar e as tradições que fazem parte do meu olhar sobre os espaços. Esses conhecimentos se complementam sem perder suas diferenças." />
          <dl className="mt-10 divide-y divide-line">
            {architecturePerspectives.map((perspective) => (
              <div key={perspective.title} className="grid gap-3 py-7 md:grid-cols-[0.4fr_0.6fr] md:gap-10">
                <dt className="font-heading text-2xl font-semibold text-brown">{perspective.title}</dt>
                <dd className="text-sm leading-8 text-light-brown md:text-base">{perspective.text}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 border-l-2 border-sage pl-6">
            <h2 className="font-heading text-2xl font-semibold text-brown">Antroposofia e filosofia de cuidado</h2>
            <p className="mt-3 max-w-4xl text-sm leading-8 text-light-brown md:text-base">A Antroposofia é uma
              influência filosófica importante na minha compreensão integral do ser humano e na maneira como oriento
              o cuidado. Participa da escuta e da atenção à vida, sem funcionar como diagnóstico técnico ou como uma
              técnica adicional ofertada ao cliente.</p>
          </div>
        </div>
      </section>
      <section className="py-18 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[0.9fr_1.1fr] md:px-8">
          <SectionHeading eyebrow="Um exemplo" title="Um quarto, uma proposta integrada" />
          <div className="space-y-5 text-sm leading-8 text-light-brown md:text-base">
            <p>No quarto, observo posição da cama, iluminação para dormir e despertar, acústica, temperatura,
              circulação, materiais, preferências sensoriais e contato visual com a natureza. Os aspectos simbólicos
              e energéticos considerados na consultoria também participam dessa leitura.</p>
            <p>Você recebe uma proposta única de ambiente, com justificativas e prioridades. A entrega conecta o que
              foi observado à mudança proposta, à intenção de projeto e à forma de executar. As recomendações técnicas
              e as práticas tradicionais são identificadas com clareza.</p>
            <Link href={canonicalRoutes.process} className="inline-flex min-h-11 items-center font-semibold text-brown underline underline-offset-4">Conhecer como trabalho</Link>
          </div>
        </div>
      </section>
      <section className="bg-surface py-18 md:py-24" id="harmonizacao">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <SectionHeading eyebrow="Uma dimensão do cuidado" title="Harmonização dentro da Arquitetura Holística" />
          <div className="mt-7 space-y-5 text-sm leading-8 text-light-brown md:text-base">
            <p>Na Arquitetura Holística, a casa é observada em sua materialidade e em sua dimensão simbólica,
              energética e espiritual. Feng Shui, Geobiologia e práticas de harmonização participam do olhar sobre o
              ambiente, enquanto a arquitetura organiza as soluções de espaço, luz, conforto e materiais. As
              recomendações nascem de uma leitura integrada e respeitosa da vida dos moradores, desde a concepção.</p>
            <p>A dimensão tradicional pode incluir leitura de Feng Shui, recursos de Geobiologia, radiestesia e,
              quando previstas, práticas de harmonização ambiental. São práticas com fundamentos distintos dos
              métodos técnicos de avaliação. A proposta informa os recursos que serão aplicados e a entrega prevista,
              sempre com consentimento.</p>
            <p>Tradições energéticas e espirituais não substituem inspeções técnicas, avaliação de mofo, radônio,
              eletricidade ou estrutura, nem tratamentos de saúde. Estudos de Neuroarquitetura não são apresentados
              como comprovação de energias sutis. Questões de saúde ambiental que exigem medição ou inspeção pedem
              avaliação instrumental ou profissional competente.</p>
          </div>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:gap-6">
            <Link href="#modalidades" className="inline-flex min-h-11 items-center text-sm font-semibold text-brown underline underline-offset-4">Conhecer a consultoria e o Projeto Integral</Link>
            <WhatsAppLink messageKey="architecture" eventNames={["whatsapp_click", "service_cta_click"]}
              tracking={{page_path: "/arquitetura-terapeutica", service_name: "architecture", cta_label: "Conversar sobre seu espaço"}}
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brown underline underline-offset-4">
              <MessageCircle size={16} aria-hidden="true" /> Conversar sobre seu espaço
            </WhatsAppLink>
          </div>
        </div>
      </section>
      <ContactCTA title="Vamos conversar sobre seu espaço?" text="A conversa inicial ajuda a definir necessidades, modalidade, recursos e entregas antes de qualquer contratação."
        cta="Conversar sobre seu espaço" page="/arquitetura-terapeutica" service="architecture" whatsappMessageKey="architecture" analyticsEvents={["whatsapp_click", "service_cta_click"]} />
    </PageShell>
  );
}
