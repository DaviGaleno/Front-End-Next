import type { Quem } from "@/lib/sessao";
import type { Vaga } from "@/lib/tipos";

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
export function podeCandidatar(quem: Quem | null): quem is Quem & { papel: "candidata" } {
  return quem?.papel === "candidata";
}

/** Só a conta que publicou pode gerenciar a vaga da sua empresa. */
export function podeGerenciarVaga(quem: Quem | null, vaga: Pick<Vaga, "autorId" | "empresaSlug">): boolean {
  return podePublicar(quem) && vaga.autorId === quem.id && vaga.empresaSlug === quem.empresaSlug;
}

/** Desistir de uma candidatura: só a pessoa que se candidatou. (frente 4) */
export function podeDesistir(
  quem: Quem | null,
  candidatura: { pessoaId: string | null },
): boolean {
  return quem?.papel === "candidata" && candidatura.pessoaId === quem.id;
}
