"use client";

import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/react";
import { trackCtaEvents, type AnalyticsEventName } from "@/lib/analytics";
import { paginas } from "@/ritmos/dados";

// GitHub Pages não fornece o endpoint de Web Analytics da Vercel.
const metricasAtivas = process.env.NEXT_PUBLIC_VERCEL_ANALYTICS_ENABLED === "true";

function paginaAtual() {
  return paginas.find(({ slug }) => slug === window.location.pathname);
}

// Só categorias fixas e rotas públicas. Nenhum texto digitado ou URL de contato.
function registrar(event: MouseEvent) {
  const origem = paginaAtual();
  if (!origem || !(event.target instanceof Element)) return;
  const link = event.target.closest("a[href]");
  if (!(link instanceof HTMLAnchorElement)) return;

  const destino = new URL(link.href);
  const eventos: AnalyticsEventName[] = [];
  let categoria: string;
  if (destino.hostname === "wa.me") {
    categoria = "WhatsApp";
    eventos.push("whatsapp_click");
    if (origem.id === 5) eventos.push("schedule_click");
  } else if (destino.protocol === "mailto:") {
    categoria = "E-mail";
    eventos.push("email_click");
  } else if (destino.hostname === "hotmart.com" || destino.hostname.endsWith(".hotmart.com")) {
    categoria = "Hotmart";
    eventos.push("service_cta_click");
  } else {
    if (destino.origin !== window.location.origin || destino.hash) return;
    const interna = paginas.find(({ slug }) => slug === destino.pathname);
    if (!interna || ![2, 3, 4, 5, 7].includes(interna.id)) return;
    categoria = interna.slug;
    eventos.push(interna.id === 7 ? "contact_cta_click" : "service_cta_click");
  }
  trackCtaEvents(eventos, {
    page_path: origem.slug,
    cta_label: link.closest("header") ? "cabecalho" : link.closest("footer") ? "rodape" : "conteudo",
    service_name: origem.id >= 2 && origem.id <= 5 ? origem.name : undefined,
    destination: categoria,
  });
}

export function Metricas() {
  useEffect(() => {
    if (!metricasAtivas) return;
    document.addEventListener("click", registrar);
    return () => document.removeEventListener("click", registrar);
  }, []);
  if (!metricasAtivas) return null;
  return (
    <Analytics
      beforeSend={(event) => {
        const atual = paginaAtual();
        return atual ? { ...event, url: window.location.origin + atual.slug } : null;
      }}
    />
  );
}
