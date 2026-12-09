"use server";

import { signIn } from "@/auth";
import { EsquemaDoCadastro } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import { guardarPessoa } from "@/lib/api";
import type { Estado } from "@/lib/tipos";

export async function cadastrar(
  estadoAnterior: Estado,
  dados: FormData
): Promise<Estado> {
  const valores = valoresDe(dados);
  delete valores.senha;

  const analise = EsquemaDoCadastro.safeParse(Object.fromEntries(dados));
  if (!analise.success) {
    return { ok: false, erros: porCampo(analise.error), valores };
  }

  const resposta = await guardarPessoa({
    ...analise.data,
    papel: "candidata",
  });

  if (!resposta.ok) {
    return {
      ok: false,
      erros: resposta.erros ?? {},
      valores,
      mensagem: resposta.mensagem,
    };
  }

  await signIn("credentials", {
    email: analise.data.email,
    senha: analise.data.senha,
    redirectTo: "/painel",
  });

  return { ok: true, erros: {}, valores: {} };
}