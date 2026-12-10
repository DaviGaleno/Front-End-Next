"use server";

import { redirect } from "next/navigation";
import { signOut } from "@/auth";
import { apagarPessoa } from "@/lib/api";
import { EsquemaDeExclusaoDaConta } from "@/lib/esquemas";
import { podeCandidatar } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";
import { ESTADO_INICIAL, type Estado } from "@/lib/tipos";

export async function apagarMinhaConta(_anterior: Estado, dados: FormData): Promise<Estado> {
  const falha = (mensagem: string): Estado => ({ ...ESTADO_INICIAL, mensagem });
  if (!EsquemaDeExclusaoDaConta.safeParse(dados.get("confirmacao")).success) {
    return falha("Confirme a exclusão da sua conta para continuar.");
  }

  const quem = await usuarioAtual().catch(() => undefined);
  if (quem === undefined) return falha("Não foi possível verificar sua sessão. Tente novamente.");
  if (!podeCandidatar(quem)) return falha("Entre como candidata para apagar a sua conta.");

  const resposta = await apagarPessoa(quem.id);
  if (!resposta.ok) return falha(resposta.mensagem);

  try {
    await signOut({ redirect: false, redirectTo: "/" });
  } catch {
    return {
      ...ESTADO_INICIAL,
      ok: true,
      mensagem: "Sua conta foi apagada. Use Sair para encerrar a sessão neste navegador.",
    };
  }
  redirect("/");
}
