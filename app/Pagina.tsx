import { dadosEstruturados } from "@/lib/seo";
import { render } from "@/ritmos/site";

export function Pagina({ id }: { id: number }) {
  // Apenas os modelos editoriais locais entram nesta renderização estática.
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: dadosEstruturados(id) }} />
      <div data-pagina={id} dangerouslySetInnerHTML={{ __html: render(id) }} />
    </>
  );
}
