"use server";

import { redirect } from "next/navigation";
import { signIn } from "@/auth";
import { EsquemaDoCadastro } from "@/lib/esquemas";
import { porCampo } from "@/lib/formulario";
import { guardarPessoa } from "@/lib/api";
import type { Estado } from "@/lib/tipos";

export async function cadastrar(
  _estadoAnterior: Estado,
  dados: FormData
): Promise<Estado> {
  const dadosDoCadastro = { nome: dados.get("nome"), email: dados.get("email"), senha: dados.get("senha") };
  const camposPublicos = {
    nome: typeof dadosDoCadastro.nome === "string" ? dadosDoCadastro.nome : "",
    email: typeof dadosDoCadastro.email === "string" ? dadosDoCadastro.email : "",
  };

  const analise = EsquemaDoCadastro.safeParse(dadosDoCadastro);
  if (!analise.success) {
    return { ok: false, erros: porCampo(analise.error), valores: camposPublicos, mensagem: "Confira os campos do cadastro." };
  }

  const resposta = await guardarPessoa({
    ...analise.data,
    papel: "candidata",
  });

  if (!resposta.ok) {
    return {
      ok: false,
      erros: resposta.erros ?? {},
      valores: camposPublicos,
      mensagem: resposta.mensagem,
    };
  }

  try {
    await signIn("credentials", {
      email: analise.data.email,
      senha: analise.data.senha,
      redirect: false,
      redirectTo: "/painel",
    });
  } catch {
    return {
      ok: true,
      erros: {},
      valores: {},
      mensagem: "Sua conta foi criada. Entre com seu e-mail e sua senha.",
    };
  }

  redirect("/painel");
}
