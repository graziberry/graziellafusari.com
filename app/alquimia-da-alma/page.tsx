import { Pagina } from "@/app/Pagina";
import { metadados } from "@/lib/seo";

const id = 5;
export const metadata = metadados(id);

export default function Alma() {
  return <Pagina id={id} />;
}
