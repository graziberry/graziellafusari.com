import { Pagina } from "@/app/Pagina";
import { metadados } from "@/lib/seo";

const id = 6;
export const metadata = metadados(id);

export default function Historia() {
  return <Pagina id={id} />;
}
