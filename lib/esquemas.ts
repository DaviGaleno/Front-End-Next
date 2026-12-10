import { z } from "zod";
import { HABILIDADES_DE_CANDIDATURA } from "@/lib/tipos";

export const EsquemaDaVaga = z.object({
  titulo:      z.string().trim().min(5, "O título precisa de pelo menos 5 caracteres.").max(120, "Use até 120 caracteres."),
  empresaSlug: z.string().min(1, "Escolha a empresa."),
  area:        z.string().trim().min(1, "Informe a área.").max(40, "Use até 40 caracteres."),
  senioridade: z.string().trim().min(1, "Informe a senioridade.").max(40, "Use até 40 caracteres."),
  local:       z.string().trim().min(1, "Diga onde é: remoto, híbrido ou a cidade.").max(60, "Use até 60 caracteres."),
  descricao:   z.string().trim()
                .min(20, "Descreva a vaga em pelo menos 20 caracteres.")
                .max(2000, "Passou de 2000 caracteres."),
  aceitaIniciante: z.literal("on").optional().transform((v) => v === "on"),
});

export const EsquemaDaEmpresa = z.object({
  nome: z.string().trim().min(2, "Informe um nome com pelo menos 2 caracteres.").max(80, "Use até 80 caracteres."),
  sobre: z.string().trim().min(20, "Descreva a empresa em pelo menos 20 caracteres.").max(600, "Use até 600 caracteres."),
  site: z.string().trim().pipe(z.url({ protocol: /^https?$/, error: "Informe um endereço que comece com http:// ou https://." })),
});

export const EsquemaDoIdDaVaga = z.string().trim().min(1, "Vaga não informada.");

export const EsquemaDeGerenciarVaga = z.object({
  id: EsquemaDoIdDaVaga,
  operacao: z.enum(["arquivar", "desarquivar", "apagar"]),
});

export const EsquemaDaCandidatura = z.object({
  vagaId: EsquemaDoIdDaVaga,
  habilidades: z.array(z.enum(HABILIDADES_DE_CANDIDATURA, "Selecione uma habilidade da lista."))
    .min(1, "Escolha ao menos uma habilidade.")
    .max(HABILIDADES_DE_CANDIDATURA.length, "Escolha apenas as habilidades da lista.")
    .transform((habilidades) => [...new Set(habilidades)]),
});

export const EsquemaDoIdDaCandidatura = z.string().trim().min(1, "Candidatura inválida.");

export const EsquemaDeEntrada = z.object({
  email: z.string().trim().pipe(z.email()),
  senha: z.string().min(1).max(72),
});

export const EsquemaDoCadastro = z.object({
  nome: z.string("Diga o seu nome completo.").trim().min(3, "Diga o seu nome completo."),
  email: z.string().trim().pipe(z.email("Esse e-mail não parece válido.")),
  senha: z.string("A senha precisa de pelo menos 8 caracteres.")
    .min(8, "A senha precisa de pelo menos 8 caracteres.")
    .max(72, "A senha pode ter no máximo 72 caracteres."),
});

export const EsquemaDeExclusaoDaConta = z.literal("apagar");
