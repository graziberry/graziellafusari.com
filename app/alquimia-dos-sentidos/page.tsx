import { Pagina } from "@/app/Pagina";
import { metadados } from "@/lib/seo";

const id = 4;
export const metadata = metadados(id);

export default function Sentidos() {
  return <Pagina id={id} />;
}
