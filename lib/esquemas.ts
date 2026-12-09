import { z } from "zod";

export const EsquemaDaVaga = z.object({
  titulo:      z.string().min(5, "O título precisa de pelo menos 5 letras."),
  empresaSlug: z.string().min(1, "Escolha a empresa."),
  area:        z.string().min(1, "Escolha a área."),
  senioridade: z.string().min(1, "Escolha a senioridade."),
  local:       z.string().min(1, "Diga onde é: remoto, híbrido ou a cidade."),
  descricao:   z.string()
                .min(80, "Descreva a vaga em pelo menos 80 caracteres.")
                .max(2000, "Passou de 2000 caracteres."),
  aceitaIniciante: z.literal("on").optional().transform((v) => v === "on"),
});

export const EsquemaDaEmpresa = z.object({
  nome: z.string().min(1, "Informe o nome da empresa."),
  sobre: z.string().min(1, "Informe a descrição da empresa."),
});

export const EsquemaDeArquivar = z.object({
  id: z.string().min(1, "Vaga não informada."),
});

export const EsquemaDaCandidatura = z.object({
  vagaId: z.string("Vaga não informada.").min(1, "Vaga não informada."),
  habilidades: z.array(z.string()).min(1, "Escolha ao menos uma habilidade."),
});

export const EsquemaDoCadastro = z.object({
  nome: z.string("Diga o seu nome completo.").trim().min(3, "Diga o seu nome completo."),
  email: z.email("Esse e-mail não parece válido."),
  senha: z.string("A senha precisa de pelo menos 8 caracteres.").min(8, "A senha precisa de pelo menos 8 caracteres."),
});