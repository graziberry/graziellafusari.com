import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ContactCTA } from "@/components/ContactCTA";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";
import { environmentJourney, personalJourney } from "@/lib/editorial-content";
import { canonicalRoutes, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Como trabalho",
  description: "Conheça os percursos independentes para ambientes e para a pessoa: escuta, análise, escolhas consentidas, propostas e orientações conforme cada serviço.",
  path: canonicalRoutes.process,
});

export default function ProcessoPage() {
  return (
    <PageShell>
      <PageHero eyebrow="Como trabalho" title="Cada pessoa e cada espaço pedem um olhar próprio."
        subtitle="A conversa inicial ajuda a escolher um percurso. O trabalho com os ambientes e o cuidado individual têm escopos próprios e podem acontecer de forma independente." />
      {[
        { eyebrow: "Para ambientes", title: "Da escuta às escolhas de projeto", steps: environmentJourney, href: canonicalRoutes.architecture, cta: "Conhecer Arquitetura Holística" },
        { eyebrow: "Para a pessoa", title: "Um percurso escolhido com você", steps: personalJourney, href: canonicalRoutes.services, cta: "Conhecer perfumaria e atendimentos" },
      ].map((journey, index) => (
        <section key={journey.eyebrow} className={`py-18 md:py-24 ${index === 0 ? "bg-surface" : ""}`}>
          <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[0.8fr_1.2fr] md:px-8">
            <div>
              <SectionHeading eyebrow={journey.eyebrow} title={journey.title} />
              <Link href={journey.href} className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brown underline underline-offset-4">
                {journey.cta} <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <ol className="space-y-7">
              {journey.steps.map((step, stepIndex) => (
                <li key={step.title} className="flex gap-4 border-t border-line pt-6 md:gap-6">
                  <span className="mt-1 shrink-0 text-xs font-bold tracking-widest text-light-brown" aria-hidden="true">{String(stepIndex + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-heading text-2xl font-semibold leading-tight text-brown">{step.title}</h3>
                    <p className="mt-3 text-sm leading-8 text-light-brown md:text-base">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ))}
      <section className="bg-surface py-18 md:py-24">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <SectionHeading eyebrow="Antes de começar" title="Clareza sobre a proposta e as entregas" />
          <div className="mt-7 space-y-5 text-sm leading-8 text-light-brown md:text-base">
            <p>A harmonização energética integra a Arquitetura Holística, ao lado das decisões de espaço, conforto,
              funcionalidade, natureza e experiência sensorial. A profundidade de cada análise e a eventual aplicação
              de práticas tradicionais são combinadas conforme a necessidade, o consentimento e o serviço contratado.</p>
            <p>A proposta comercial identifica o que será analisado, quais recursos serão usados e quais documentos
              visuais e orientações serão entregues. Pranchas, detalhamentos e eventual acompanhamento dependem do
              escopo contratado. Procedimentos ou resultados específicos não são prometidos antes dessa definição.</p>
          </div>
        </div>
      </section>
      <ContactCTA title="Por onde faz sentido começar?" cta="Conversar sobre o seu momento" page="/processo" service="general" whatsappMessageKey="homepage" />
    </PageShell>
  );
}
