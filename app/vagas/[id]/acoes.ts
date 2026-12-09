"use server";

import { revalidatePath } from "next/cache";
import { usuarioAtual } from "@/lib/sessao";
import { podeCandidatar } from "@/lib/permissoes";
import { EsquemaDaCandidatura } from "@/lib/esquemas";
import { porCampo } from "@/lib/formulario";
import { guardarCandidatura } from "@/lib/api";
import type { Estado } from "@/lib/tipos";

export async function enviarCandidatura(
  estadoAnterior: Estado,
  dados: FormData
): Promise<Estado> {
  const quem = await usuarioAtual();
  if (!podeCandidatar(quem)) {
    return {
      ok: false,
      erros: {},
      valores: {},
      mensagem: "Entre como candidata para se candidatar.",
    };
  }

  const analise = EsquemaDaCandidatura.safeParse({
    vagaId: dados.get("vagaId"),
    habilidades: dados.getAll("habilidades").map(String),
  });

  if (!analise.success) {
    return { ok: false, erros: porCampo(analise.error), valores: {} };
  }

  const resposta = await guardarCandidatura(
    {
      ...analise.data,
      nome: quem.nome,
      email: quem.email,
    },
    quem.id
  );

  if (!resposta.ok) {
    return {
      ok: false,
      erros: resposta.erros ?? {},
      valores: {},
      mensagem: resposta.mensagem,
    };
  }

  revalidatePath("/vagas/" + analise.data.vagaId);
  return { ok: true, erros: {}, valores: {}, mensagem: "Candidatura enviada!" };
}