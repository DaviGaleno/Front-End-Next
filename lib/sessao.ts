import { cache } from "react";
import { auth } from "@/auth";
import { buscarPessoa } from "@/lib/api";
import type { Pessoa } from "@/lib/tipos";

export type Quem = Pessoa;

export const usuarioAtual = cache(async (): Promise<Quem | null> => {
  const sessao = await auth();
  const id = sessao?.user?.id;
  return id ? (await buscarPessoa(id)) ?? null : null;
});
