"use server";

import { AuthError } from "next-auth";
import { redirect } from "next/navigation";
import { signIn } from "@/auth";
import { EsquemaDeEntrada } from "@/lib/esquemas";

export async function entrar(dados: FormData) {
  const resultado = EsquemaDeEntrada.safeParse({ email: dados.get("email"), senha: dados.get("senha") });
  if (!resultado.success) redirect("/entrar?erro=credenciais");

  try {
    await signIn("credentials", { ...resultado.data, redirect: false, redirectTo: "/painel" });
  } catch (falha) {
    redirect(falha instanceof AuthError && falha.type === "CredentialsSignin"
      ? "/entrar?erro=credenciais"
      : "/entrar?erro=servico");
  }

  redirect("/painel");
}
