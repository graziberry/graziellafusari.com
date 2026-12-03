import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ContactCTA } from "@/components/ContactCTA";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";
import { aboutStory } from "@/lib/editorial-content";
import { canonicalRoutes, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Sobre Graziella Fusari | Arquitetura, Sensibilidade e Espiritualidade",
  absoluteTitle: true,
  description: "A trajetória de Graziella Fusari: arquitetura, sensibilidade, Antroposofia, natureza, espiritualidade e cerca de sete anos de estudos em perfumaria natural e terapêutica.",
  path: canonicalRoutes.about,
});

export default function SobrePage() {
  return (
    <PageShell>
      <PageHero eyebrow="Minha trajetória" title="Minha história começou muito antes de se tornar trabalho."
        subtitle="Sensibilidade, espiritualidade, arquitetura e natureza acompanham a maneira como percebo a vida e cuido de pessoas e espaços." />
      <section className="bg-surface py-18 md:py-24">
        <div className="mx-auto max-w-4xl space-y-6 px-5 text-base leading-8 text-light-brown md:px-8 md:text-lg">
          <p>Minha trajetória não começou com a decisão de reunir técnicas. Desde a infância, a sensibilidade e a
            espiritualidade fazem parte de como percebo a vida. A Antroposofia, que conheci ainda na adolescência,
            ampliou minha compreensão do ser humano. A arquitetura me deu fundamentos para projetar e transformar
            espaços, enquanto os estudos sobre os sentidos, a natureza e as relações entre pessoas e ambientes foram
            aprofundando esse olhar. A perfumaria natural nasceu também da minha relação intensa com os cheiros e
            tornou-se um campo próprio de atuação.</p>
          <p>Hoje, esses percursos convivem na maneira como trabalho. Ao cuidar de ambientes, recorro ao conhecimento
            técnico da arquitetura e a perspectivas complementares — sem confundir tradição espiritual com comprovação
            científica. Ao cuidar de pessoas, a perfumaria e os atendimentos integrativos têm seu próprio espaço.</p>
        </div>
      </section>
      {aboutStory.map((section, index) => (
        <section key={section.eyebrow} className={`py-14 md:py-18 ${index % 2 ? "bg-surface" : ""}`}>
          <div className="mx-auto grid max-w-7xl gap-7 px-5 md:grid-cols-[0.9fr_1.1fr] md:gap-12 md:px-8">
            <SectionHeading eyebrow={section.eyebrow} title={section.title} />
            <p className="text-sm leading-8 text-light-brown md:text-base">{section.text}</p>
          </div>
        </section>
      ))}
      <section className="border-t border-line py-10">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Link href={canonicalRoutes.process} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brown underline underline-offset-4">
            Conheça como trabalho <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <ContactCTA cta="Conversar com Graziella" page="/sobre" service="general" whatsappMessageKey="homepage" />
    </PageShell>
  );
}
