"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { guardarVaga } from "@/lib/api";
import { EsquemaDaVaga } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import { podePublicar } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";
import type { Estado } from "@/lib/tipos";

export async function criarVaga(_anterior: Estado, dados: FormData): Promise<Estado> {
  const quem = await usuarioAtual();
  const valores = valoresDe(dados);
  if (!podePublicar(quem)) {
    return { ok: false, erros: {}, valores, mensagem: "Entre com uma conta de empresa para publicar." };
  }

  const analise = EsquemaDaVaga.safeParse({ ...valores, empresaSlug: quem.empresaSlug });
  if (!analise.success) {
    return { ok: false, erros: porCampo(analise.error), valores };
  }

  const resposta = await guardarVaga({ ...analise.data, autorId: quem.id });
  if (!resposta.ok) {
    return { ok: false, erros: resposta.erros, valores, mensagem: resposta.mensagem };
  }
  updateTag("vagas");
  redirect(`/vagas/${resposta.dado.id}`);
}
