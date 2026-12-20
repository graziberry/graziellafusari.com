import { Pagina } from "@/app/Pagina";
import { metadados } from "@/lib/seo";

const id = 8;
export const metadata = metadados(id);

export default function Cuidados() {
  return <Pagina id={id} />;
}
