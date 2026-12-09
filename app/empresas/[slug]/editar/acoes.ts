"use server";

import { revalidatePath, updateTag } from "next/cache";
import { buscarEmpresa, editarEmpresa } from "@/lib/api";
import { EsquemaDaEmpresa } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import type { Estado } from "@/lib/tipos";
import { usuarioAtual } from "@/lib/sessao";
import { podeEditarEmpresa } from "@/lib/permissoes";

export async function salvarEmpresa(
  slug: string,
  estadoAnterior: Estado,
  dados: FormData,
): Promise<Estado> {
  const valores = valoresDe(dados);

  const quem = await usuarioAtual();
  if (!podeEditarEmpresa(quem, slug)) {
    return {
      ok: false,
      erros: {},
      valores,
      mensagem: "Só quem fala por esta empresa pode editar o perfil.",
    };
  }

  const analise = EsquemaDaEmpresa.safeParse(Object.fromEntries(dados));
  if (!analise.success) {
    return { ok: false, erros: porCampo(analise.error), valores };
  }

  const empresaAtual = await buscarEmpresa(slug);
  if (!empresaAtual) {
    return {
      ok: false,
      erros: {},
      valores,
      mensagem: "Essa empresa não está cadastrada.",
    };
  }

  const resposta = await editarEmpresa(slug, { ...analise.data, site: empresaAtual.site });
  if (!resposta.ok) {
    return { ok: false, erros: resposta.erros, valores, mensagem: resposta.mensagem };
  }

  updateTag("empresas");
  updateTag("vagas");
  revalidatePath("/empresas/" + slug);
  return { ok: true, erros: {}, valores: {}, mensagem: "Perfil salvo." };
}
