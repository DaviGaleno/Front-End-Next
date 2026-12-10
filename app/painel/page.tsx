import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { usuarioAtual, type Quem } from "@/lib/sessao";
import { buscarEmpresa, listarCandidaturasDe, listarVagasDoAutor } from "@/lib/api";
import AcaoDaVaga from "@/components/AcaoDaVaga";
import BannerDaPagina from "@/components/BannerDaPagina";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import DesistirDaCandidatura from "@/components/DesistirDaCandidatura";
import { sair } from "./acoes";
import { desistir } from "./acoes-frente-4";
import { podeGerenciarVaga, podePublicar } from "@/lib/permissoes";

export const metadata: Metadata = { title: "Minha área · Leque de Vagas" };

// O mesmo desenho do CardDeVaga do passo 2: quem já viu o mural reconhece.
const CARTAO = "rounded-xl border border-borda transition-colors hover:border-borda-campo";
const LINK_DO_CARTAO = "block px-4 py-3.5 no-underline";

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
      <form action={sair} className="border-t border-borda pt-4">
        <BotaoDeEnviar variante="secundario" enviando="Saindo…">Sair</BotaoDeEnviar>
      </form>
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
    <>
      {empresa ? (
        <p className="text-sm text-suave">
          Você publica pela {empresa.nome} ·{" "}
          <Link href={`/empresas/${encodeURIComponent(empresa.slug)}/editar`} className="text-principal">
            Editar perfil
          </Link>
        </p>
      ) : <p className="text-sm text-suave">O perfil da empresa não está disponível.</p>}
      <div className="mb-3 mt-6 flex flex-wrap items-center justify-between gap-3">
        <h2 className="m-0">Suas vagas</h2>
        {podePublicar(quem) && (
          <Link
            href="/vagas/nova"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-borda-campo bg-fundo px-3.5 text-sm font-semibold text-principal no-underline transition-colors hover:bg-superficie"
          >
            <span aria-hidden="true" className="text-lg leading-none">+</span>
            Nova vaga
          </Link>
        )}
      </div>
      {vagas.length === 0 ? (
        <p>
          Nenhuma vaga publicada por você.
        </p>
      ) : (
        <ul className="grid gap-3">
          {vagas.map((vaga) => (
            <li key={vaga.id} className={`${CARTAO} flex flex-wrap items-center justify-between gap-2 pr-4`}>
              <div className={LINK_DO_CARTAO}>
                {vaga.arquivada ? <span className="font-semibold">{vaga.titulo}</span> : (
                  <Link href={`/vagas/${encodeURIComponent(vaga.id)}`} className="font-semibold">
                    {vaga.titulo}
                  </Link>
                )}
                <span className="block text-sm text-suave">
                  {vaga.arquivada ? "Arquivada" : "Aberta"}
                </span>
              </div>
              {podeGerenciarVaga(quem, vaga) && (
                <div className="flex flex-wrap items-start gap-2 px-4 pb-3.5 sm:px-0 sm:py-2">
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
    </>
  );
}

/* Frente 3 · o painel de quem se candidata: as candidaturas DELA. */
async function PainelDaCandidata({ quem }: { quem: Quem }) {
  const candidaturas = await listarCandidaturasDe(quem.id);
  return (
    <>
      <h2>Suas candidaturas</h2>
      {candidaturas.length === 0 ? (
        <p>
          Nenhuma ainda. <Link href="/vagas">Ver as vagas</Link>
        </p>
      ) : (
        <ul className="grid gap-3">
          {candidaturas.map((c) => (
            <li key={c.id} className={`${CARTAO} flex flex-wrap items-center justify-between gap-2`}>
              <div className={LINK_DO_CARTAO}>
                {c.vaga ? (
                  <Link href={`/vagas/${c.vaga.id}`} className="font-semibold">{c.vaga.titulo}</Link>
                ) : <span className="font-semibold">Vaga indisponível</span>}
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
    </>
  );
}
