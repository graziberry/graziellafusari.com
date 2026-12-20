import { cabecalho, rodape } from "./elementos";
import { inicio } from "./inicio";
import { almanaque } from "./almanaque";
import { internas } from "./internas";

export function render(id:number): string {
  const miolo = id===1 ? inicio() : id===2 ? almanaque() : internas(id);
  return cabecalho(id) + '<main id="conteudo" tabindex="-1">' + miolo + '</main>' + rodape();
}
