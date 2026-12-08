"use server";

import { updateTag } from "next/cache";
import { apagarCandidatura, buscarCandidatura } from "@/lib/api";
import { podeDesistir } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";
import type { Estado } from "@/lib/tipos";

export async function desistir(
  id: string,
  estadoAnterior: Estado,
  dados: FormData,
): Promise<Estado> {
  void estadoAnterior;
  void dados;

  const [quem, candidatura] = await Promise.all([
    usuarioAtual(),
    buscarCandidatura(id),
  ]);

  if (!candidatura || !podeDesistir(quem, { pessoaId: candidatura.pessoaId ?? null })) {
    return {
      ok: false,
      erros: {},
      valores: {},
      mensagem: "Só quem se candidatou pode desistir.",
    };
  }

  const gravou = await apagarCandidatura(candidatura.id);
  if (!gravou.ok) {
    return { ok: false, erros: gravou.erros, valores: {}, mensagem: gravou.mensagem };
  }

  updateTag("candidaturas");
  return { ok: true, erros: {}, valores: {} };
}
