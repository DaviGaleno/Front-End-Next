"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { buscarVagaParaGerenciar, editarVaga } from "@/lib/api";
import { EsquemaDaVaga, EsquemaDoIdDaVaga } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import { podeGerenciarVaga, podePublicar } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";
import type { Estado } from "@/lib/tipos";

export async function salvarVaga(id: string, _anterior: Estado, dados: FormData): Promise<Estado> {
  const valores = valoresDe(dados);
  const falha = (mensagem: string): Estado => ({ ok: false, erros: {}, valores, mensagem });
  const idValidado = EsquemaDoIdDaVaga.safeParse(id);
  if (!idValidado.success) return falha("Vaga inválida.");

  try {
    const quem = await usuarioAtual();
    if (!podePublicar(quem)) return falha("Entre como empresa para editar uma vaga.");

    const vaga = await buscarVagaParaGerenciar(idValidado.data);
    if (!vaga || !podeGerenciarVaga(quem, vaga)) return falha("Você só pode editar suas próprias vagas.");

    const analise = EsquemaDaVaga.safeParse({ ...valores, empresaSlug: vaga.empresaSlug });
    if (!analise.success) {
      return { ...falha("Confira os campos da vaga."), erros: porCampo(analise.error) };
    }

    const resposta = await editarVaga(vaga.id, analise.data);
    if (!resposta.ok) return { ...falha(resposta.mensagem), erros: resposta.erros };
  } catch {
    return falha("Não foi possível salvar a vaga. Tente novamente.");
  }

  updateTag("vagas");
  redirect("/painel");
}
