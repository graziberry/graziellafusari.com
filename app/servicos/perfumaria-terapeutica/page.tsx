import type { Metadata } from "next";
import { canonicalRoutes, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Perfumaria Natural e Terapêutica",
  description:
    "Perfumaria natural e terapêutica com matérias-primas botânicas, composição olfativa, memória e atenção às preferências e sensibilidades individuais.",
  path: canonicalRoutes.perfumery,
  robots: {
    index: false,
    follow: true,
  },
});

export { default } from "@/app/perfumaria-terapeutica/page";
