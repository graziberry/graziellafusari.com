import type { Metadata } from "next";
import { compartilhamento, dominio, email, pagina } from "@/ritmos/dados";
import { whatsappNumber } from "@/lib/whatsapp";

const siteName = "Graziella Fusari";
const language = "pt-BR";

export function absoluteUrl(path: string): string {
  return new URL(path, dominio).href;
}

export function metadados(id: number): Metadata {
  const { title, description, slug } = pagina(id);
  const url = absoluteUrl(slug);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName,
      locale: "pt_BR",
      title,
      description,
      url,
      images: [{
        url: compartilhamento,
        width: 1200,
        height: 630,
        alt: "A Alquimia dos Ritmos · Graziella Fusari",
      }],
    },
    twitter: { card: "summary_large_image", title, description, images: [compartilhamento] },
  };
}

export function dadosEstruturados(id: number): string {
  const { title, name, description, slug } = pagina(id);
  const url = absoluteUrl(slug);
  const site = { "@id": absoluteUrl("/#site") };
  const autora = { "@id": absoluteUrl("/#graziella") };
  const paginaWeb = { "@id": url + "#pagina" };
  const graph: object[] = [
    {
      ...site, "@type": "WebSite", url: absoluteUrl("/"), name: siteName,
      inLanguage: language, publisher: autora,
    },
    {
      ...autora, "@type": "Person", name: siteName, url: absoluteUrl(pagina(6).slug),
      jobTitle: ["Arquiteta e urbanista", "Perfumista botânica e ancestral"],
    },
    {
      "@id": absoluteUrl("/#servicos"), "@type": "ProfessionalService",
      url: absoluteUrl("/"), name: siteName, description: pagina(1).description,
      email, telephone: "+" + whatsappNumber,
    },
    {
      ...paginaWeb,
      "@type": id === 6 ? "AboutPage" : id === 7 ? "ContactPage" : "WebPage",
      name: title, url, description, image: compartilhamento,
      inLanguage: language, isPartOf: site, author: autora,
      ...(id === 1 ? {} : { breadcrumb: { "@id": url + "#caminho" } }),
    },
  ];
  if (id !== 1) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": url + "#caminho",
      itemListElement: [pagina(1), pagina(id)].map((item, index) => ({
        "@type": "ListItem", position: index + 1, name: item.name, item: absoluteUrl(item.slug),
      })),
    });
  }
  if (id === 2) {
    graph.push({
      "@type": "Book", "@id": url + "#almanaque", name: "A Alquimia dos Ritmos",
      bookFormat: "https://schema.org/EBook", bookEdition: "2027",
      author: autora, description, url, mainEntityOfPage: paginaWeb, inLanguage: language,
    });
  } else if (id >= 3 && id <= 5) {
    graph.push({
      "@type": "Service", "@id": url + "#servico", name, description, url,
      mainEntityOfPage: paginaWeb, provider: { "@id": absoluteUrl("/#servicos") },
    });
  }
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
  return json.replace(/</g, "\\u003c");
}
