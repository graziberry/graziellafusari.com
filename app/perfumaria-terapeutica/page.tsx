import type { Metadata } from "next";
import Link from "next/link";
import { ContactCTA } from "@/components/ContactCTA";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";
import { canonicalRoutes, createBreadcrumbJsonLd, createPageMetadata, createServiceJsonLd } from "@/lib/seo";

const pageTitle = "Perfumaria Natural e Terapêutica";
const pageDescription = "Perfumaria natural e terapêutica com matérias-primas botânicas, composição olfativa, memória e atenção às preferências e sensibilidades individuais.";

export const metadata: Metadata = createPageMetadata({title: pageTitle, description: pageDescription, path: canonicalRoutes.perfumery});

export default function PerfumariaTerapeuticaPage() {
  return (
    <PageShell>
      <JsonLd data={[
        createServiceJsonLd({name: pageTitle, description: pageDescription, path: canonicalRoutes.perfumery}),
        createBreadcrumbJsonLd([{name: "Início", path: canonicalRoutes.home}, {name: pageTitle, path: canonicalRoutes.perfumery}]),
      ]} />
      <PageHero eyebrow="Perfumaria Natural e Terapêutica" title="Perfumaria natural: uma forma de cuidar por meio dos sentidos."
        subtitle="Criações e experiências olfativas com matérias-primas botânicas. Um campo próprio de expressão, memória e cuidado para a pessoa e, quando desejado, para os lugares." />
      <section className="bg-surface py-18 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[0.9fr_1.1fr] md:px-8">
          <SectionHeading eyebrow="Meu encontro com os aromas" title="Uma sensibilidade antiga, um estudo contínuo" />
          <div className="space-y-5 text-sm leading-8 text-light-brown md:text-base">
            <p>Meu encontro com a perfumaria nasceu de uma sensibilidade antiga aos cheiros. Foi o desejo de
              compreender mais profundamente essa experiência que me levou a estudar matérias-primas naturais,
              composição olfativa e perfumaria terapêutica. Hoje, a criação com plantas, resinas, madeiras e flores
              é um caminho de expressão e cuidado que existe por si — e que também pode dialogar com o espaço quando desejado.</p>
            <p>Há cerca de sete anos, aprofundo esse estudo. A botânica, a história das matérias-primas e a experiência
              de cada pessoa participam do processo de criação, junto à escuta e à composição olfativa.</p>
            <Link href={canonicalRoutes.about} className="inline-flex min-h-11 items-center font-semibold text-brown underline underline-offset-4">Conheça minha trajetória</Link>
          </div>
        </div>
      </section>
      <section className="py-18 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading eyebrow="Da planta à composição" title="O que participa de uma criação olfativa" />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              {title: "Matérias-primas e suas histórias", text: "Óleos essenciais, tinturas botânicas, flores, madeiras, resinas e especiarias oferecem texturas e percursos olfativos distintos. A origem botânica e a história desses materiais fazem parte da pesquisa e das escolhas de composição."},
              {title: "Memória e expressão pessoal", text: "Um cheiro pode se conectar a lembranças, lugares e experiências. Essa relação é individual: a criação parte da escuta do que você reconhece, aprecia ou prefere evitar, sem atribuir o mesmo significado a um aroma para todas as pessoas."},
              {title: "Composição e experiência", text: "As matérias-primas são combinadas para construir uma linguagem olfativa coerente com a proposta. Preferências, intenção, contexto de uso e percepção orientam a criação, para uso pessoal ou, quando desejado, para um ambiente."},
              {title: "Preferências e sensibilidades", text: "Antes de definir uma composição ou experiência, conversamos sobre preferências, sensibilidades e contexto de uso. A origem natural não torna um aroma adequado a todas as pessoas; cuidados e orientações são definidos conforme a proposta."},
            ].map((item) => (
              <article key={item.title} className="border-t border-line pt-6">
                <h3 className="font-heading text-2xl font-semibold text-brown">{item.title}</h3>
                <p className="mt-4 text-sm leading-8 text-light-brown md:text-base">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-surface py-18 md:py-24">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <SectionHeading eyebrow="Cuidado pelos sentidos" title="Uma proposta própria, com atenção à sua experiência" />
          <div className="mt-7 space-y-5 text-sm leading-8 text-light-brown md:text-base">
            <p>A dimensão terapêutica é apresentada como experiência sensorial e subjetiva de cuidado. Não há
              garantia de efeitos clínicos, e a perfumaria não substitui diagnóstico ou tratamento de saúde.</p>
            <p>Você pode contratar uma criação ou experiência olfativa independentemente de uma consultoria de
              arquitetura ou de um atendimento integrativo. Objetivo, formato, orientações e eventual retorno são
              definidos na conversa e na proposta.</p>
            <Link href={canonicalRoutes.process} className="inline-flex min-h-11 items-center font-semibold text-brown underline underline-offset-4">Conhecer como trabalho</Link>
          </div>
        </div>
      </section>
      <ContactCTA title="Que história você gostaria de expressar por meio dos aromas?"
        text="Podemos conversar sobre suas preferências, sensibilidades e o contexto da criação, para definir uma proposta olfativa com você."
        cta="Falar sobre perfumaria" page="/perfumaria-terapeutica" service="perfumery" whatsappMessageKey="perfumery" analyticsEvents={["whatsapp_click", "service_cta_click"]} />
    </PageShell>
  );
}
