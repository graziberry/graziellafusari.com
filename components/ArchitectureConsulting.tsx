import { Check, MessageCircle } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { architectureConsulting } from "@/lib/editorial-content";

export function ArchitectureConsulting() {
  const consulting = architectureConsulting;

  return (
    <section id="consultoria" className="scroll-mt-24 bg-surface py-18 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-4xl">
          <SectionHeading eyebrow="Para a sua casa" title={consulting.title} />
          <p className="mt-6 text-lg font-semibold leading-8 text-brown md:text-xl">
            {consulting.tagline}
          </p>
          <div className="mt-7 space-y-5 text-sm leading-8 text-light-brown md:text-base">
            {consulting.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>

        <h3 className="mt-9 font-heading text-2xl font-semibold text-brown">{consulting.recommendationsHeading}</h3>
        <ul className="mt-6 grid gap-x-10 gap-y-5 md:grid-cols-2">
          {consulting.items.map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm leading-8 text-light-brown md:text-base">
              <Check size={18} className="mt-1.5 shrink-0 text-sage" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-10 max-w-4xl border-l-2 border-sage pl-5 md:pl-6">
          <p className="text-base font-semibold leading-8 text-brown md:text-lg"><strong>{consulting.reassurance}</strong></p>
        </div>
        <div className="mt-6 max-w-4xl space-y-5 text-sm leading-8 text-light-brown md:text-base">
          {consulting.closingParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <WhatsAppLink messageKey="consulting" eventNames={["whatsapp_click", "service_cta_click"]}
            tracking={{ page_path: "/arquitetura-terapeutica", service_name: consulting.title, cta_label: consulting.cta }}
            className="cta-on-dark inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brown px-6 py-4 text-center text-sm font-semibold transition hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brown">
            <MessageCircle size={17} className="shrink-0" aria-hidden="true" />{consulting.cta}
          </WhatsAppLink>
          <Link href="#projeto-integral" className="inline-flex min-h-11 items-center text-sm font-semibold text-brown underline underline-offset-4">
            Conhecer o Projeto Integral
          </Link>
        </div>
      </div>
    </section>
  );
}
