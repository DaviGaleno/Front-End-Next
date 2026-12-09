import type { Metadata } from "next";
import Link from "next/link";
import { listarEmpresas, listarVagas } from "@/lib/api";
import estilos from "./empresas.module.css";
export const metadata: Metadata = {
  title: "Empresas · Leque de Vagas",
  description:
    "As empresas que publicam vagas para quem está migrando para tecnologia.",
};

export default async function Empresas() {
  const [empresas, vagas] = await Promise.all([listarEmpresas(), listarVagas()]);

  return (
    <section className={estilos.pagina}>
      <header className={estilos.banner}>
        <h1>Empresas do Leque de Vagas</h1>
        <p>Conheça as equipes que publicam vagas de tecnologia e encontre oportunidades em cada perfil.</p>
      </header>

      <ul className={estilos.grade} aria-label="Empresas cadastradas">
        {empresas.map((empresa) => {
          const quantas = vagas.filter(
            (vaga) => vaga.empresaSlug === empresa.slug,
          ).length;

          return (
            <li key={empresa.slug}>
              <Link href={`/empresas/${encodeURIComponent(empresa.slug)}`} className={estilos.cartao}>
                <span aria-hidden="true" className={estilos.inicial}>{empresa.nome.slice(0, 1).toLocaleUpperCase("pt-BR")}</span>
                <span className={estilos.cartaoTexto}>
                  <strong>{empresa.nome}</strong>
                  <span className="text-sm text-suave">
                    {quantas === 0 ? "Sem vagas abertas" : quantas === 1 ? "1 vaga aberta" : `${quantas} vagas abertas`}
                  </span>
                </span>
                <span aria-hidden="true" className={estilos.seta}>→</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
