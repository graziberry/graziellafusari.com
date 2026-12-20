import { Pagina } from "@/app/Pagina";
import { metadados } from "@/lib/seo";

const id = 1;
export const metadata = metadados(id);

export default function Inicio() {
  return <Pagina id={id} />;
}
