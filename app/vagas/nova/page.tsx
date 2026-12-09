import { redirect } from "next/navigation";
import { buscarEmpresa } from "@/lib/api";
import { podePublicar } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";
import FormularioDeVaga from "@/components/FormularioDeVaga";
import { criarVaga } from "./acoes";

export default async function NovaVagaPage() {
  const quem = await usuarioAtual();
  if (!quem) redirect("/entrar");
  if (!podePublicar(quem)) redirect("/painel");
  const empresa = await buscarEmpresa(quem.empresaSlug);

  return (
    <section>
      <h1>Publicar uma vaga</h1>
      {empresa
        ? <FormularioDeVaga empresa={empresa.nome} acao={criarVaga} />
        : <p role="alert">A empresa da sua conta não foi encontrada.</p>}
    </section>
  );
}
