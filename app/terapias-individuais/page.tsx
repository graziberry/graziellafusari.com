import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { ContactCTA } from "@/components/ContactCTA";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { integrativeModalities } from "@/lib/editorial-content";
import { canonicalRoutes, createBreadcrumbJsonLd, createPageMetadata, createServiceJsonLd } from "@/lib/seo";

const pageTitle = "Atendimentos Integrativos";
const pageDescription = "Um espaço independente de escuta e cuidado para a pessoa, com radiestesia, mesa radiônica e ferramentas de Access Consciousness, conforme a proposta escolhida.";

export const metadata: Metadata = createPageMetadata({title: pageTitle, description: pageDescription, path: canonicalRoutes.therapy});

export default function TerapiasIndividuaisPage() {
  return (
    <PageShell>
      <JsonLd data={[
        createServiceJsonLd({name: pageTitle, description: pageDescription, path: canonicalRoutes.therapy}),
        createBreadcrumbJsonLd([{name: "Início", path: canonicalRoutes.home}, {name: pageTitle, path: canonicalRoutes.therapy}]),
      ]} />
      <PageHero eyebrow="Atendimentos Integrativos" title="Um espaço de escuta e cuidado para a pessoa."
        subtitle="Um caminho independente, conduzido de acordo com a prática escolhida e as necessidades conversadas. Não é necessário contratar uma consultoria de arquitetura para participar." />
      <section className="bg-surface py-18 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[0.9fr_1.1fr] md:px-8">
          <SectionHeading eyebrow="Seu momento" title="Nem todo processo começa na casa" />
          <div className="space-y-5 text-sm leading-8 text-light-brown md:text-base">
            <p>Nem todo processo começa na casa. Às vezes, a necessidade é pessoal: um momento de transição, uma busca
              de significado, uma vontade de cuidar de si ou de dedicar atenção à própria vida interior. Nesses casos,
              os atendimentos integrativos são um caminho independente, conduzido de acordo com a prática escolhida
              e as necessidades conversadas.</p>
            <p>O primeiro encontro de escuta ajuda a definir o objetivo e a escolher, com consentimento, a modalidade
              adequada à proposta. A dimensão energética e espiritual é conversada com transparência e respeito às
              suas crenças, limites e escolhas.</p>
          </div>
        </div>
      </section>
      <section className="py-18 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading eyebrow="Modalidades" title="Recursos escolhidos em conjunto"
            subtitle="Cada prática tem uma forma de condução própria. Objetivo, formato e limites são explicados antes de iniciar o atendimento." />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {integrativeModalities.map((resource) => (
              <article key={resource.title} className="rounded-card border border-line bg-surface p-6">
                <h3 className="font-heading text-2xl font-semibold text-brown">{resource.title}</h3>
                <p className="mt-4 text-sm leading-8 text-light-brown">{resource.text}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 max-w-4xl border-l-2 border-sage pl-5 text-sm leading-8 text-light-brown">
            As práticas integrativas e espirituais não substituem diagnóstico ou tratamento por profissionais de
            saúde. Não são prometidos resultados médicos ou psicológicos. Orientações e eventual retorno dependem
            do escopo escolhido.
          </p>
          <WhatsAppLink messageKey="therapy" eventNames={["whatsapp_click", "schedule_click", "service_cta_click"]}
            tracking={{page_path: "/terapias-individuais", service_name: "therapy", cta_label: "Agendar atendimento individual"}}
            className="cta-on-dark mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brown px-6 py-4 text-center text-xs font-bold transition hover:bg-terracotta">
            <MessageCircle size={16} className="shrink-0" aria-hidden="true" />Agendar atendimento individual
          </WhatsAppLink>
        </div>
      </section>
      <ContactCTA title="O que você deseja cuidar neste momento?" text="Podemos conversar sobre sua necessidade e explicar as modalidades disponíveis, para que a escolha seja feita com clareza e consentimento."
        cta="Conversar sobre um atendimento" page="/terapias-individuais" service="therapy" whatsappMessageKey="therapy" analyticsEvents={["whatsapp_click", "schedule_click", "service_cta_click"]} />
    </PageShell>
  );
}
