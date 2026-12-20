import { Pagina } from "@/app/Pagina";
import { metadados } from "@/lib/seo";

const id = 7;
export const metadata = metadados(id);

export default function Contato() {
  return <Pagina id={id} />;
}
