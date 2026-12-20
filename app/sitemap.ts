import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { paginas } from "@/ritmos/dados";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return paginas.map(({ slug }) => ({ url: absoluteUrl(slug) }));
}
