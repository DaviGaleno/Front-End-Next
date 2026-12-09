import { cache } from "react";
import { auth } from "@/auth";

export type Papel = "candidata" | "empresa";

export type Quem = {
  id: string;
  nome: string;
  email: string;
  papel: Papel;
  empresaSlug?: string | null;
};

/**
 * Lê a sessão atual no servidor.
 * Envolvida em `cache()` do React para que, se a página e um componente
 * filho chamarem `usuarioAtual()` na mesma requisição, a leitura rode uma vez só.
 */
export const usuarioAtual = cache(async (): Promise<Quem | null> => {
  const sessao = await auth();
  const usuario = sessao?.user as Partial<Quem> | undefined;

  if (!usuario?.id || !usuario?.email || !usuario?.nome || !usuario?.papel) {
    return null;
  }

  return {
    id: usuario.id,
    nome: usuario.nome,
    email: usuario.email,
    papel: usuario.papel,
    empresaSlug: usuario.empresaSlug ?? null,
  };
});