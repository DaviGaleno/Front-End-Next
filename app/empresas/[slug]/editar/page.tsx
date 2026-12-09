import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import FormularioDaEmpresa from "./formulario";
import { buscarEmpresa } from "@/lib/api";
import { podeEditarEmpresa } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";

type Props = { params: Promise<{ slug: string }> };

export default async function EditarEmpresaPage({ params }: Props) {
  const { slug } = await params;
  const quem = await usuarioAtual();
  if (!quem) redirect("/entrar");
  if (!podeEditarEmpresa(quem, slug)) redirect("/painel");
  const empresa = await buscarEmpresa(slug);

  if (!empresa) notFound();

  return (
    <section>
      <h1>Editar perfil da {empresa.nome}</h1>
      <FormularioDaEmpresa empresa={empresa} />
      <p>
        <Link href={`/empresas/${empresa.slug}`}>Voltar para a empresa</Link>
      </p>
    </section>
  );
}
