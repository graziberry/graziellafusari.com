import { ArrowRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import type { AnalyticsEventName } from "@/lib/analytics";
import type { WhatsAppMessageKey } from "@/lib/whatsapp";

type ContactCTAProps = {
  title?: string;
  text?: string;
  cta?: string;
  secondaryCta?: string;
  page?: string;
  service?: string;
  whatsappMessageKey?: WhatsAppMessageKey;
  analyticsEvents?: AnalyticsEventName[];
};

export function ContactCTA({
  title = "Qual cuidado faz sentido para o seu momento?",
  text = "Podemos conversar sobre seu espaço, uma criação olfativa ou um atendimento individual. Cada caminho tem sua própria proposta, sem contratação obrigatória de outros serviços.",
  cta = "Agendar conversa pelo WhatsApp",
  secondaryCta = "Conhecer os serviços",
  page,
  service,
  whatsappMessageKey = "homepage",
  analyticsEvents = ["whatsapp_click"],
}: ContactCTAProps) {
  return (
    <section className="bg-brown py-18 text-surface md:py-24">
      <div className="mx-auto flex max-w-5xl flex-col items-center px-5 text-center md:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-blush">Contato</p>
        <h2 className="mt-4 font-heading text-3xl font-semibold leading-tight md:text-5xl">{title}</h2>
        {text ? <p className="mt-6 max-w-2xl text-sm leading-7 text-surface/75 md:text-base">{text}</p> : null}
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <WhatsAppLink
            messageKey={whatsappMessageKey}
            eventNames={analyticsEvents}
            tracking={{ page_path: page, service_name: service, cta_label: cta }}
            aria-label={cta}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-surface px-7 py-4 text-xs font-bold uppercase leading-6 tracking-[0.14em] text-brown transition hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-surface"
          >
            <MessageCircle size={16} />
            {cta}
          </WhatsAppLink>
          <Link
            href="/servicos"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-surface/30 px-7 py-4 text-xs font-bold uppercase tracking-[0.14em] transition hover:bg-surface/10"
          >
            {secondaryCta}
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
