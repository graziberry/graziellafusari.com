import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { ContactCTA } from "@/components/ContactCTA";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceOverviewCards } from "@/components/ServiceOverviewCards";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { architectureServices, faqItems } from "@/lib/site-content";
import { canonicalRoutes, createFaqJsonLd, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Serviços",
  description: "Consultoria de Arquitetura Holística, Projeto Integral, Perfumaria Natural e Terapêutica e Atendimentos Integrativos para pessoas e espaços.",
  path: canonicalRoutes.services,
});

export default function ServicosPage() {
  return (
    <PageShell>
      <JsonLd data={createFaqJsonLd(faqItems)} />
      <PageHero eyebrow="Caminhos de cuidado" title="Por onde você gostaria de começar?"
        subtitle="Um projeto para o espaço, uma criação olfativa ou um cuidado individual. Cada serviço tem identidade e escopo próprios, sem contratação obrigatória dos demais." />
      <section className="bg-surface py-18 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading eyebrow="Pessoas e espaços" title="Três formas de cuidar, uma mesma atenção" />
          <div className="mt-10"><ServiceOverviewCards /></div>
          <p className="mt-8 max-w-4xl border-l-2 border-sage pl-5 text-sm leading-8 text-light-brown">
            A harmonização integra a Consultoria de Arquitetura Holística e o Projeto Integral. Perfumaria e atendimentos
            individuais são serviços próprios: uma composição olfativa ou uma sessão individual só entra na proposta
            se houver interesse e contratação específica.
          </p>
        </div>
      </section>
      <section className="py-18 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading eyebrow="Dentro da Arquitetura Holística" title="Uma consultoria e um projeto com propostas próprias"
            subtitle="Conhecimentos arquitetônicos, humanos, ambientais e sensoriais se articulam com a harmonização em uma proposta integrada. A profundidade da análise e as entregas são definidas antes da contratação." />
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {architectureServices.map((service) => (
              <article key={service.title} className="flex flex-col rounded-card border border-line bg-surface p-6">
                <h3 className="font-heading text-2xl font-semibold text-brown">{service.title}</h3>
                <p className="mt-4 text-sm leading-8 text-light-brown">{service.description}</p>
                <p className="mt-5 border-t border-line pt-4 text-sm leading-7 text-light-brown">{service.ideal}</p>
                <div className="mt-auto pt-6">
                  <WhatsAppLink messageKey={service.kind === "consulting" ? "consulting" : "project"} eventNames={["whatsapp_click", "service_cta_click"]}
                    tracking={{page_path: "/servicos", service_name: service.title, cta_label: service.cta}}
                    className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold leading-6 text-brown underline underline-offset-4">
                    {service.cta}<MessageCircle size={16} className="shrink-0" aria-hidden="true" />
                  </WhatsAppLink>
                </div>
              </article>
            ))}
          </div>
          <Link href={`${canonicalRoutes.architecture}#modalidades`} className="mt-8 inline-flex min-h-11 items-center text-sm font-semibold text-brown underline underline-offset-4">Conhecer a consultoria e o Projeto Integral</Link>
        </div>
      </section>
      <section className="bg-surface py-18 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading eyebrow="Para esclarecer" title="Perguntas frequentes" />
          <div className="mt-10 divide-y divide-line">
            {faqItems.map((item) => (
              <details key={item.question} className="py-5">
                <summary className="cursor-pointer py-2 font-heading text-2xl font-semibold leading-tight text-brown">{item.question}</summary>
                <p className="mt-4 max-w-4xl text-sm leading-8 text-light-brown md:text-base">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <ContactCTA title="Não sabe por onde começar?" text="Podemos conversar sobre sua necessidade e identificar qual serviço corresponde melhor ao que você procura, sem compromisso de contratar outras etapas."
        cta="Quero entender qual serviço é ideal para mim" page="/servicos" service="general" whatsappMessageKey="homepage" analyticsEvents={["whatsapp_click", "service_cta_click"]} />
    </PageShell>
  );
}
