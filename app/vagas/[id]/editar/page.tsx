import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import FormularioDeVaga from "@/components/FormularioDeVaga";
import { buscarVagaParaGerenciar } from "@/lib/api";
import { podeGerenciarVaga, podePublicar } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";
import { salvarVaga } from "./acoes";

export default async function EditarVaga({ params }: { params: Promise<{ id: string }> }) {
  const quem = await usuarioAtual();
  if (!quem) redirect("/entrar");
  if (!podePublicar(quem)) redirect("/painel");

  const { id } = await params;
  const vaga = await buscarVagaParaGerenciar(id);
  if (!vaga || !podeGerenciarVaga(quem, vaga)) notFound();

  return (
    <section>
      <h1>Editar vaga</h1>
      <FormularioDeVaga empresa={vaga.empresa} vaga={vaga} acao={salvarVaga.bind(null, vaga.id)} />
      <p><Link href="/painel">Voltar para o painel</Link></p>
    </section>
  );
}
