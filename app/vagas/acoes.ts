"use server";

import { revalidatePath, updateTag } from "next/cache";
import { EsquemaDeGerenciarVaga } from "@/lib/esquemas";
import { apagarVaga, buscarVagaParaGerenciar, definirArquivamentoDaVaga } from "@/lib/api";
import { usuarioAtual } from "@/lib/sessao";
import { podeGerenciarVaga, podePublicar } from "@/lib/permissoes";
import type { Estado } from "@/lib/tipos";

export async function gerenciarVaga(operacaoSolicitada: string, _anterior: Estado, dados: FormData): Promise<Estado> {
  const falha = (mensagem: string): Estado => ({ ok: false, erros: {}, valores: {}, mensagem });
  const analise = EsquemaDeGerenciarVaga.safeParse({ id: dados.get("id"), operacao: operacaoSolicitada });
  if (!analise.success) return falha("A vaga ou a operação informada é inválida.");

  const { id, operacao } = analise.data;
  try {
    const quem = await usuarioAtual();
    if (!podePublicar(quem)) return falha("Entre como empresa para gerenciar uma vaga.");

    const vaga = await buscarVagaParaGerenciar(id);
    if (!vaga || !podeGerenciarVaga(quem, vaga)) return falha("Você só pode gerenciar suas próprias vagas.");

    const resultado = operacao === "apagar"
      ? await apagarVaga(vaga.id)
      : await definirArquivamentoDaVaga(vaga.id, operacao === "arquivar");
    if (!resultado.ok) return falha(resultado.mensagem);
  } catch {
    return falha("Não foi possível atualizar a vaga. Tente novamente.");
  }

  updateTag("vagas");
  revalidatePath("/painel");
  return { ok: true, erros: {}, valores: {} };
}
