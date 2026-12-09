"use server";

import { updateTag } from "next/cache";
import { EsquemaDeArquivar } from "@/lib/esquemas";
import { arquivarVaga, buscarVagaParaGerenciar } from "@/lib/api";
import { usuarioAtual } from "@/lib/sessao";
import { podeGerenciarVaga } from "@/lib/permissoes";
export async function arquivar(dados: FormData) {
  const analise = EsquemaDeArquivar.safeParse(Object.fromEntries(dados));
  if (!analise.success) {
    throw new Error(analise.error.issues[0]?.message ?? "Vaga inválida.");
  }

  const [quem, vaga] = await Promise.all([
    usuarioAtual(),
    buscarVagaParaGerenciar(analise.data.id),
  ]);
  if (!vaga || !podeGerenciarVaga(quem, vaga)) return;

  const resultado = await arquivarVaga(vaga.id);
  if (!resultado.ok) return;

  updateTag("vagas");
}
