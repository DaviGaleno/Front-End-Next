"use server";

import { revalidatePath } from "next/cache";
import { usuarioAtual } from "@/lib/sessao";
import { podeCandidatar } from "@/lib/permissoes";
import { EsquemaDaCandidatura } from "@/lib/esquemas";
import { porCampo } from "@/lib/formulario";
import { buscarVagaParaGerenciar, guardarCandidatura } from "@/lib/api";
import { HABILIDADES_DE_CANDIDATURA, type Estado } from "@/lib/tipos";

export async function enviarCandidatura(
  id: string,
  _estadoAnterior: Estado,
  dados: FormData
): Promise<Estado> {
  const habilidades = dados.getAll("habilidades");
  const valores = Object.fromEntries(
    HABILIDADES_DE_CANDIDATURA.filter((habilidade) => habilidades.includes(habilidade))
      .map((habilidade) => [habilidade, "on"]),
  );
  const falha = (mensagem: string): Estado => ({ ok: false, erros: {}, valores, mensagem });
  const analise = EsquemaDaCandidatura.safeParse({
    vagaId: id,
    habilidades,
  });

  if (!analise.success) {
    return { ...falha("Confira os dados da candidatura."), erros: porCampo(analise.error) };
  }

  const quem = await usuarioAtual().catch(() => undefined);
  if (quem === undefined) return falha("Não foi possível verificar sua sessão. Tente novamente.");
  if (!podeCandidatar(quem)) return falha("Entre como candidata para se candidatar.");

  const vaga = await buscarVagaParaGerenciar(analise.data.vagaId).catch(() => null);
  if (vaga === null) return falha("Não foi possível consultar a vaga. Tente novamente.");
  if (!vaga || vaga.arquivada) return falha("Esta vaga não está disponível para candidaturas.");

  const resposta = await guardarCandidatura(
    {
      ...analise.data,
      vagaId: vaga.id,
      nome: quem.nome,
      email: quem.email,
    },
    quem.id
  );

  if (!resposta.ok) {
    return { ...falha(resposta.mensagem), erros: resposta.erros };
  }

  revalidatePath("/painel");
  return { ok: true, erros: {}, valores: {}, mensagem: "Candidatura enviada!" };
}
