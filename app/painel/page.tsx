import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { usuarioAtual, type Quem } from "@/lib/sessao";
import { buscarEmpresa, listarCandidaturasDe, listarVagasDoAutor } from "@/lib/api";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import DesistirDaCandidatura from "@/components/DesistirDaCandidatura";
import { sair } from "./acoes";
import { desistir } from "./acoes-frente-4";
import { arquivar } from "@/app/vagas/acoes";
import { podeGerenciarVaga } from "@/lib/permissoes";

export const metadata: Metadata = { title: "Minha área · Leque de Vagas" };

// O mesmo desenho do CardDeVaga do passo 2: quem já viu o mural reconhece.
const CARTAO = "rounded-xl border border-borda transition-colors hover:border-borda-campo";
const LINK_DO_CARTAO = "block px-4 py-3.5 no-underline";

export default async function Painel() {
  const quem = await usuarioAtual();
  if (!quem) redirect("/entrar");
  return (
    <section>
      <h1>Olá, {quem.nome}</h1>
      {quem.papel === "empresa" ? (
        <PainelDaEmpresa quem={quem} />
      ) : (
        <PainelDaCandidata quem={quem} />
      )}
      <form action={sair} className="mt-8">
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
      <p className="text-sm text-suave">
        Você publica pela {empresa?.nome ?? quem.empresaSlug} ·{" "}
        <Link href={`/empresas/${quem.empresaSlug}/editar`} className="text-principal">
          editar o perfil
        </Link>
      </p>
      <h2>Suas vagas</h2>
      {vagas.length === 0 ? (
        <p>
          Nenhuma vaga publicada por você. <Link href="/vagas/nova">Publicar a primeira</Link>
        </p>
      ) : (
        <ul className="grid gap-3">
          {vagas.map((vaga) => (
            <li key={vaga.id} className={`${CARTAO} flex flex-wrap items-center justify-between gap-2 pr-4`}>
              <Link href={`/vagas/${vaga.id}`} className={LINK_DO_CARTAO}>
                <span className="font-semibold">{vaga.titulo}</span>
                <span className="block text-sm text-suave">
                  {vaga.arquivada ? "Arquivada" : "Aberta"}
                </span>
              </Link>
              {podeGerenciarVaga(quem, vaga) && (
                <Link href={`/vagas/${encodeURIComponent(vaga.id)}/editar`} className="underline">
                  Editar
                </Link>
              )}
              {/* Frente 4 · o botão mora AQUI, e não no mural: o mural é
                  igual para todo mundo (○), e o botão é de uma pessoa só. */}
              {!vaga.arquivada && <form action={arquivar} className="pb-3.5 sm:pb-0">
                <input type="hidden" name="id" value={vaga.id} />
                <BotaoDeEnviar variante="perigo" enviando="Arquivando…">
                  Arquivar
                </BotaoDeEnviar>
              </form>}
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
