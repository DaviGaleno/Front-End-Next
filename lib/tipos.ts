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
  autorId?: string | null;
  arquivada?: boolean;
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

export type Candidatura = {
  id: string;
  vagaId: string;
  nome: string;
  email: string;
  habilidades: string[];
  enviadaEm: string;
  pessoaId?: string | null;
};
