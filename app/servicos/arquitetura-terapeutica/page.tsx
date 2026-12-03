import type { Metadata } from "next";
import { canonicalRoutes, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Arquitetura Holística",
  description:
    "Consultoria de Arquitetura Holística e Projeto Integral para integrar funcionalidade, conforto, estética e harmonização dos ambientes.",
  path: canonicalRoutes.architecture,
  robots: {
    index: false,
    follow: true,
  },
});

export { default } from "@/app/arquitetura-terapeutica/page";
