import { Pagina } from "@/app/Pagina";
import { metadados } from "@/lib/seo";

const id = 2;
export const metadata = metadados(id);

export default function Ritmos() {
  return <Pagina id={id} />;
}
