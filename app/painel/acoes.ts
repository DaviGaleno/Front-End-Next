"use server";

import { signOut } from "@/auth";
import { redirect } from "next/navigation";
import { ESTADO_INICIAL, type Estado } from "@/lib/tipos";

export async function sair(): Promise<Estado> {
  try {
    await signOut({ redirect: false, redirectTo: "/" });
  } catch {
    return { ...ESTADO_INICIAL, mensagem: "Não foi possível sair. Tente novamente." };
  }
  redirect("/");
}
