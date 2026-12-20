import type { Metadata } from "next";
import { cabecalho, rodape } from "@/ritmos/elementos";

export const metadata: Metadata = {
  title: "Página não encontrada | Graziella Fusari",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  const conteudo = `${cabecalho(0)}
    <main id="conteudo" tabindex="-1">
      <section class="secao contato centro"><div class="leitura">
        <h1>Esta página se perdeu no caminho.</h1>
        <p>Talvez o endereço tenha mudado. Você pode voltar ao início ou conhecer o almanaque.</p>
        <div class="acoes">
          <a class="botao" href="/">Voltar ao início</a>
          <a class="botao contorno" href="/alquimia-dos-ritmos/">Conhecer o almanaque</a>
        </div>
      </div></section>
    </main>${rodape()}`;

  return <div dangerouslySetInnerHTML={{ __html: conteudo }} />;
}
