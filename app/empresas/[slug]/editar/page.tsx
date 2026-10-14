import Link from "next/link";
import { notFound } from "next/navigation";
import FormularioDaEmpresa from "./formulario";
import { buscarEmpresa } from "@/lib/api";

type Props = { params: Promise<{ slug: string }> };

export default async function EditarEmpresaPage({ params }: Props) {
  const { slug } = await params;
  const empresa = await buscarEmpresa(slug);

  if (!empresa) notFound();

  return (
    <main>
      <h1>Editar perfil da {empresa.nome}</h1>
      <FormularioDaEmpresa empresa={empresa} />
      <p>
        <Link href={`/empresas/${empresa.slug}`}>Voltar para a empresa</Link>
      </p>
    </main>
  );
}
