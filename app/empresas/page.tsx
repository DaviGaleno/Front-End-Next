import type { Metadata } from "next";
import Link from "next/link";
import { listarEmpresas, listarVagas } from "@/lib/api";
export const metadata: Metadata = {
  title: "Empresas · Leque de Vagas",
  description:
    "As empresas que publicam vagas para quem está migrando para tecnologia.",
};

export default async function Empresas() {
  const [empresas, vagas] = await Promise.all([listarEmpresas(), listarVagas()]);

  return (
    <section>
      <h1>Empresas</h1>

      <ul className="grid gap-3">
        {empresas.map((empresa) => {
          /* A contagem é feita no servidor a partir das vagas carregadas. */
          const quantas = vagas.filter(
            (vaga) => vaga.empresaSlug === empresa.slug,
          ).length;

          return (
            <li
              key={empresa.slug}
              className="rounded-xl border border-borda transition-colors hover:border-borda-campo"
            >
              <Link
                href={`/empresas/${empresa.slug}`}
                className="block px-4 py-3.5 no-underline"
              >
                <span className="font-semibold">{empresa.nome}</span>
                <span className="block text-sm text-suave">
                  {quantas === 1 ? "1 vaga aberta" : `${quantas} vagas abertas`}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
