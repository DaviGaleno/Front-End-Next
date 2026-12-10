"use server";

import { revalidatePath } from "next/cache";
import { apagarCandidatura, buscarCandidatura } from "@/lib/api";
import { EsquemaDoIdDaCandidatura } from "@/lib/esquemas";
import { podeCandidatar, podeDesistir } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";
import type { Estado } from "@/lib/tipos";

export async function desistir(id: string): Promise<Estado> {
  const falha = (mensagem: string): Estado => ({ ok: false, erros: {}, valores: {}, mensagem });
  const analise = EsquemaDoIdDaCandidatura.safeParse(id);
  if (!analise.success) return falha("Candidatura inválida.");

  const quem = await usuarioAtual().catch(() => undefined);
  if (quem === undefined) return falha("Não foi possível verificar sua sessão. Tente novamente.");
  if (!podeCandidatar(quem)) return falha("Entre como candidata para desistir.");

  const candidatura = await buscarCandidatura(analise.data).catch(() => null);
  if (candidatura === null) return falha("Não foi possível consultar a candidatura. Tente novamente.");
  if (!candidatura || !podeDesistir(quem, candidatura)) return falha("Só quem se candidatou pode desistir.");

  const gravou = await apagarCandidatura(candidatura.id);
  if (!gravou.ok) {
    return { ok: false, erros: gravou.erros, valores: {}, mensagem: gravou.mensagem };
  }

  revalidatePath("/painel");
  return { ok: true, erros: {}, valores: {} };
}
