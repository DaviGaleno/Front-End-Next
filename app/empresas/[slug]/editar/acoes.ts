"use server";

import { revalidatePath, updateTag } from "next/cache";
import { editarEmpresa } from "@/lib/api";
import { EsquemaDaEmpresa } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import type { Estado } from "@/lib/tipos";
import { usuarioAtual } from "@/lib/sessao";
import { podeEditarEmpresa } from "@/lib/permissoes";

export async function salvarEmpresa(
  slug: string,
  _estadoAnterior: Estado,
  dados: FormData,
): Promise<Estado> {
  const valores = valoresDe(dados);

  const quem = await usuarioAtual().catch(() => undefined);
  if (quem === undefined) {
    return { ok: false, erros: {}, valores, mensagem: "Não foi possível verificar sua sessão. Tente novamente." };
  }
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
    return { ok: false, erros: porCampo(analise.error), valores, mensagem: "Confira os campos do perfil." };
  }

  const resposta = await editarEmpresa(slug, analise.data);
  if (!resposta.ok) {
    return { ok: false, erros: resposta.erros, valores, mensagem: resposta.mensagem };
  }

  updateTag("empresas");
  updateTag("vagas");
  revalidatePath(`/empresas/${encodeURIComponent(slug)}`);
  const { nome, sobre, site } = resposta.dado;
  return { ok: true, erros: {}, valores: { nome, sobre, site }, mensagem: "Perfil salvo." };
}
