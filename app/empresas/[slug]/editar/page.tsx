import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import FormularioDaEmpresa from "./formulario";
import { buscarEmpresa } from "@/lib/api";
import { podeEditarEmpresa } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";
import estilos from "../../empresas.module.css";

type Props = { params: Promise<{ slug: string }> };

export default async function EditarEmpresaPage({ params }: Props) {
  const { slug } = await params;
  const quem = await usuarioAtual();
  if (!quem) redirect("/entrar");
  if (!podeEditarEmpresa(quem, slug)) redirect("/painel");
  const empresa = await buscarEmpresa(slug);

  if (!empresa) notFound();

  return (
    <section className={estilos.pagina}>
      <nav aria-label="Navegação da edição de perfil">
        <Link href="/painel" className={estilos.voltar}>
          <span aria-hidden="true">←</span> Minha área
        </Link>
      </nav>
      <header className={estilos.banner}>
        <h1>Editar perfil da {empresa.nome}</h1>
        <p>Essas informações aparecem no perfil público da empresa.</p>
      </header>
      <div className={estilos.formularioEdicao}>
        <FormularioDaEmpresa empresa={empresa} />
      </div>
      <Link href={`/empresas/${encodeURIComponent(empresa.slug)}`}>Ver perfil público</Link>
    </section>
  );
}
