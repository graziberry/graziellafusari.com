import { Pagina } from "@/app/Pagina";
import { metadados } from "@/lib/seo";

const id = 3;
export const metadata = metadados(id);

export default function Lar() {
  return <Pagina id={id} />;
}
