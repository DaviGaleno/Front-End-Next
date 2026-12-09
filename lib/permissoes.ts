import type { Quem } from "@/lib/sessao";

/**
 * AS REGRAS DE QUEM PODE O QUÊ, num arquivo só.
 *
 * - a TELA usa para decidir o que desenhar (conveniência);
 * - a AÇÃO usa para decidir se faz (a tranca).
 *
 * Regra escrita duas vezes diverge na primeira mudança. Escrita uma vez, a
 * tela e a ação nunca discordam.
 */

/** Publicar vaga: só quem fala por uma empresa. (frente 1) */
export function podePublicar(
  quem: Quem | null,
): quem is Quem & { empresaSlug: string } {
  return quem?.papel === "empresa" && typeof quem.empresaSlug === "string";
}

/** Editar o perfil de uma empresa: só quem fala por ELA. (frente 2) */
export function podeEditarEmpresa(quem: Quem | null, slug: string): boolean {
  return quem?.papel === "empresa" && quem.empresaSlug === slug;
}

/** Candidatar-se: só quem entrou como candidata. (frente 3) */
export function podeCandidatar(quem: Quem | null): quem is Quem {
  return quem?.papel === "candidata";
}

/** Arquivar: só quem publicou. Vaga sem dono ninguém arquiva. (frente 4) */
export function podeArquivar(quem: Quem | null, vaga: { autorId: string | null }): boolean {
  return quem?.papel === "empresa" && vaga.autorId === quem.id;
}

/** Desistir de uma candidatura: só a pessoa que se candidatou. (frente 4) */
export function podeDesistir(
  quem: Quem | null,
  candidatura: { pessoaId: string | null },
): boolean {
  return quem?.papel === "candidata" && candidatura.pessoaId === quem.id;
}
