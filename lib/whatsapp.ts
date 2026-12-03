export const whatsappNumber = "5511976217579";

export const whatsappMessages = {
  homepage:
    "Olá, Graziella. Vim pelo site e gostaria de conversar sobre os seus serviços.",
  architecture:
    "Olá, Graziella. Gostaria de conversar sobre os seus serviços de Arquitetura Holística para minha casa.",
  consulting:
    "Olá, Graziella. Tenho interesse na Consultoria de Arquitetura Holística para minha casa.",
  project:
    "Olá, Graziella. Tenho interesse no Projeto Integral e gostaria de conversar sobre meu espaço.",
  perfumery:
    "Olá, Graziella. Vim pelo site e gostaria de saber mais sobre perfumaria natural e terapêutica.",
  therapy: "Olá, Graziella. Gostaria de saber mais sobre os atendimentos individuais.",
} as const;

export type WhatsAppMessageKey = keyof typeof whatsappMessages;

export function getWhatsAppHref(messageKey: WhatsAppMessageKey = "homepage") {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessages[messageKey])}`;
}

export const whatsappHref = getWhatsAppHref("homepage");
