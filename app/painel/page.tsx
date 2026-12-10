import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { usuarioAtual, type Quem } from "@/lib/sessao";
import { buscarEmpresa, listarCandidaturasDe, listarVagasDoAutor } from "@/lib/api";
import AcaoDaVaga from "@/components/AcaoDaVaga";
import ApagarConta from "@/components/ApagarConta";
import BannerDaPagina from "@/components/BannerDaPagina";
import DesistirDaCandidatura from "@/components/DesistirDaCandidatura";
import SairDaConta from "@/components/SairDaConta";
import { desistir } from "./acoes-frente-4";
import { podeGerenciarVaga, podePublicar } from "@/lib/permissoes";

export const metadata: Metadata = { title: "Minha área · Leque de Vagas" };

const CARTAO = "rounded-xl border border-borda bg-superficie p-4";
const TITULO_CARTAO = "break-words font-semibold text-principal";

export default async function Painel() {
  const quem = await usuarioAtual();
  if (!quem) redirect("/entrar");
  return (
    <section className="grid gap-6 sm:gap-8">
      <BannerDaPagina
        titulo={`Olá, ${quem.nome}`}
        descricao={quem.papel === "empresa"
          ? "Gerencie as vagas que você publicou e acesse o perfil da sua empresa."
          : "Acompanhe as vagas para as quais você se candidatou."}
      />
      {quem.papel === "empresa" ? (
        <PainelDaEmpresa quem={quem} />
      ) : (
        <PainelDaCandidata quem={quem} />
      )}
      <div className="flex flex-wrap items-start gap-3 border-t border-borda pt-4">
        <SairDaConta />
        {quem.papel === "candidata" && <ApagarConta />}
      </div>
    </section>
  );
}

/* Frente 2 · o painel de quem publica: as vagas DELA, e não o mural inteiro. */
async function PainelDaEmpresa({ quem }: { quem: Quem }) {
  const [empresa, vagas] = await Promise.all([
    quem.empresaSlug ? buscarEmpresa(quem.empresaSlug) : undefined,
    listarVagasDoAutor(quem.id),
  ]);
  return (
    <section aria-labelledby="titulo-vagas-painel" className="grid gap-3">
      {empresa ? (
        <p className="m-0 text-sm text-suave">
          Você publica pela {empresa.nome} ·{" "}
          <Link href={`/empresas/${encodeURIComponent(empresa.slug)}/editar`} className="font-semibold text-foco">
            Editar perfil
          </Link>
        </p>
      ) : <p className="m-0 text-sm text-suave">O perfil da empresa não está disponível.</p>}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="titulo-vagas-painel" className="m-0">Suas vagas</h2>
        {podePublicar(quem) && (
          <Link
            href="/vagas/nova"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#553184] px-3.5 text-sm font-semibold text-white no-underline transition-colors hover:bg-[#3f2266]"
          >
            <span aria-hidden="true" className="text-lg leading-none">+</span>
            Nova vaga
          </Link>
        )}
      </div>
      {vagas.length === 0 ? (
        <p className={`${CARTAO} m-0 text-suave`}>
          Nenhuma vaga publicada por você.
        </p>
      ) : (
        <ul className="grid gap-3">
          {vagas.map((vaga) => (
            <li key={vaga.id} className={`${CARTAO} grid gap-3`}>
              <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
                {vaga.arquivada ? <span className={TITULO_CARTAO}>{vaga.titulo}</span> : (
                  <Link href={`/vagas/${encodeURIComponent(vaga.id)}`} className={TITULO_CARTAO}>
                    {vaga.titulo}
                  </Link>
                )}
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${vaga.arquivada
                  ? "bg-fundo text-suave"
                  : "bg-sucesso-fundo text-sucesso"}`}>
                  {vaga.arquivada ? "Arquivada" : "Aberta"}
                </span>
              </div>
              {podeGerenciarVaga(quem, vaga) && (
                <div className="flex flex-wrap items-start gap-2 border-t border-borda pt-3">
                  <Link href={`/vagas/${encodeURIComponent(vaga.id)}/editar`} className="px-2 py-2 underline">
                    Editar
                  </Link>
                  <AcaoDaVaga
                    key={vaga.arquivada ? "desarquivar" : "arquivar"}
                    id={vaga.id}
                    titulo={vaga.titulo}
                    operacao={vaga.arquivada ? "desarquivar" : "arquivar"}
                  />
                  <AcaoDaVaga id={vaga.id} titulo={vaga.titulo} operacao="apagar" />
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/* Frente 3 · o painel de quem se candidata: as candidaturas DELA. */
async function PainelDaCandidata({ quem }: { quem: Quem }) {
  const candidaturas = await listarCandidaturasDe(quem.id);
  return (
    <section aria-labelledby="titulo-candidaturas-painel" className="grid gap-3">
      <h2 id="titulo-candidaturas-painel" className="m-0">Suas candidaturas</h2>
      {candidaturas.length === 0 ? (
        <p className={`${CARTAO} m-0 text-suave`}>
          Nenhuma candidatura enviada. <Link href="/vagas" className="font-semibold text-foco">Ver vagas</Link>
        </p>
      ) : (
        <ul className="grid gap-3">
          {candidaturas.map((c) => (
            <li key={c.id} className={`${CARTAO} flex flex-wrap items-center justify-between gap-2`}>
              <div className="min-w-0">
                {c.vaga ? (
                  <Link href={`/vagas/${encodeURIComponent(c.vaga.id)}`} className={TITULO_CARTAO}>{c.vaga.titulo}</Link>
                ) : <span className={TITULO_CARTAO}>Vaga indisponível</span>}
                <span className="block text-sm text-suave">
                  Enviada em {new Date(c.enviadaEm).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" })}
                </span>
              </div>
              <DesistirDaCandidatura
                acao={desistir.bind(null, c.id)}
                pergunta="Desistir desta candidatura?"
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
