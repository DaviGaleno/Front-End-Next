export type Vaga = {
  id: string;
  titulo: string;
  empresa: string;
  empresaSlug: string;
  area: string;
  senioridade: string;
  local: string;
  aceitaIniciante: boolean;
  descricao: string;
  autorId: string | null;
  arquivada: boolean;
  publicadaEm: string;
};

export type VagaEntrada = Omit<Vaga, "id" | "empresa" | "autorId" | "arquivada" | "publicadaEm">;

export type Pessoa = {
  id: string;
  nome: string;
  email: string;
  papel: "candidata" | "empresa";
  empresaSlug: string | null;
};

export type Numeros = {
  total: number;
  aceitamIniciante: number;
  arquivadas: number;
  porArea: Record<string, number>;
  porSenioridade: Record<string, number>;
};

export type Empresa = {
  slug: string;
  nome: string;
  sobre: string;
  site: string;
};

export type Estado = {
  ok: boolean;
  erros: Record<string, string>;
  valores: Record<string, string>;
  mensagem?: string;
};

export const ESTADO_INICIAL: Estado = { ok: false, erros: {}, valores: {} };

export const HABILIDADES_DE_CANDIDATURA = ["HTML", "CSS", "JavaScript", "React", "SQL"] as const;

export type Candidatura = {
  id: string;
  vagaId: string;
  nome: string;
  email: string;
  habilidades: string[];
  enviadaEm: string;
  pessoaId: string | null;
};

export type CandidaturaComVaga = Candidatura & {
  vaga: Pick<Vaga, "id" | "titulo" | "empresa"> | null;
};
