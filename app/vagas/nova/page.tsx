import FormularioDeVaga from "./fomulario";
import { listarEmpresas } from "@/lib/api";

export default async function NovaVagaPage() {
  const empresas = await listarEmpresas();

  return (
    <main>
      <h1>Publicar uma vaga</h1>
      <FormularioDeVaga empresas={empresas} />
    </main>
  );
}