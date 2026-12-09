import type { Vaga, Empresa, Candidatura, Numeros } from "@/lib/tipos";
import { prisma } from "@/lib/prisma";

const FONTE =
  "https://raw.githubusercontent.com/Um-Leque-de-Tecnologia/lequedevagas-web/main/dados";

const criadas: Vaga[] = [];
const arquivadas = new Set<string>();
const candidaturas: Candidatura[] = [];
const editadas = new Map<string, Empresa>();


const CACHE_VAGAS = { next: { revalidate: 60, tags: ["vagas"] } };

const CACHE_EMPRESAS = { next: { revalidate: 3600, tags: ["empresas"] } };

// API oficial do projeto; o nome da equipe corresponde ao repositÃ³rio GitHub.
const API = "https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/equipe/front-end-next";

async function ler<T>(caminho: string, etiqueta: string): Promise<T | undefined> {
  const resposta = await fetch(`${API}${caminho}`, {
    next: { revalidate: 60, tags: [etiqueta] },
  });
  if (resposta.status === 404) return undefined;
  if (!resposta.ok) throw new Error(`GET ${caminho} respondeu ${resposta.status}`);
  return resposta.json();
}

type ResultadoDaGravacao<T> =
  | { ok: true; dado: T }
  | { ok: false; status: number; erros: Record<string, string>; mensagem: string };

async function gravar<T>(metodo: string, caminho: string, corpo?: unknown): Promise<ResultadoDaGravacao<T>> {
  const resposta = await fetch(`${API}${caminho}`, {
    method: metodo,
    headers: { "Content-Type": "application/json" },
    body: corpo === undefined ? undefined : JSON.stringify(corpo),
  });
  if (resposta.status >= 500) throw new Error(`${metodo} ${caminho} respondeu ${resposta.status}`);
  if (resposta.status === 204) return { ok: true, dado: null as T };
  const corpoDaResposta = await resposta.json();
  if (resposta.ok) return { ok: true, dado: corpoDaResposta };
  return {
    ok: false,
    status: resposta.status,
    erros: corpoDaResposta.campos ?? {},
    mensagem: corpoDaResposta.erro ?? "NÃ£o foi possÃ­vel concluir a solicitaÃ§Ã£o.",
  };
}

/** Os nÃºmeros vÃªm agregados do backend, sem baixar as vagas para contÃ¡-las. */
export async function buscarNumeros(): Promise<Numeros> {
  const numeros = await ler<Numeros>("/numeros", "vagas");
  if (!numeros) throw new Error("GET /numeros respondeu 404");
  return numeros;
}

/** A busca da API inclui a vaga arquivada e seu autor para validar a permissÃ£o. */
export function buscarVagaParaArquivar(id: string): Promise<Vaga | undefined> {
  return ler<Vaga>(`/vagas/${encodeURIComponent(id)}`, "vagas");
}

/** A API altera apenas o campo arquivada e mantÃ©m a vaga no banco. */
export function arquivarVaga(id: string) {
  return gravar<Vaga>("PATCH", `/vagas/${encodeURIComponent(id)}`, { arquivada: true });
}

/** A ação de desistir precisa saber quem é a pessoa dona da candidatura. */
export function buscarCandidatura(id: string): Promise<Candidatura | undefined> {
  return ler<Candidatura>(`/candidaturas/${encodeURIComponent(id)}`, "candidaturas");
}

// Substitui prisma.candidatura.create
export async function guardarCandidatura(
  candidatura: { vagaId: string; nome: string; email: string; habilidades: string[] },
  pessoaId: string
) {
  return gravar("/candidaturas", {
    method: "POST",
    body: JSON.stringify({ ...candidatura, pessoaId }),
  });
}

// Substitui prisma.candidatura.findMany
export async function listarCandidaturasDe(pessoaId: string) {
  return buscar(`/candidaturas?pessoaId=${pessoaId}`);
}

// Substitui prisma.pessoa.create (o hash da senha e checagem de e-mail único ocorrem na API)
export async function guardarPessoa(pessoa: {
  nome: string;
  email: string;
  senha: string;
  papel: "candidata";
}) {
  return gravar("/pessoas", {
    method: "POST",
    body: JSON.stringify(pessoa),
  });
}

/** Desiste de uma candidatura sem apagar as demais da pessoa. */
export function apagarCandidatura(id: string) {
  return gravar<null>("DELETE", `/candidaturas/${encodeURIComponent(id)}`);
}


async function buscarVagasPublicadas(): Promise<Vaga[]> {
  const resposta = await fetch(`${FONTE}/vagas.json`, CACHE_VAGAS);

  if (!resposta.ok) {
    throw new Error(`vagas.json respondeu ${resposta.status}`);
  }

  return resposta.json();
}

export async function listarVagas(): Promise<Vaga[]> {
  const [publicadas, criadas, arquivadas] = await Promise.all([
    buscarVagasPublicadas(),
    prisma.vaga.findMany({
      where: { arquivada: false },
      orderBy: { criadaEm: "desc" },
    }),
    prisma.vaga.findMany({
      where: { arquivada: true },
      select: { id: true },
    }),
  ]);
  const idsNoBanco = new Set([
    ...criadas.map((vaga) => vaga.id),
    ...arquivadas.map((vaga) => vaga.id),
  ]);

  return [...criadas, ...publicadas.filter((vaga) => !idsNoBanco.has(vaga.id))];
}

export async function buscarVaga(id: string): Promise<Vaga | undefined> {
  const vagas = await listarVagas();
  return vagas.find((vaga) => vaga.id === id);
}

export async function listarEmpresas(): Promise<Empresa[]> {
  const resposta = await fetch(`${FONTE}/empresas.json`, CACHE_EMPRESAS);
  if (!resposta.ok) {
    throw new Error(`empresas.json respondeu ${resposta.status}`);
  }
  return resposta.json();
}

export function guardarVaga(vaga: Vaga) {
  criadas.unshift(vaga);
}

export async function buscarEmpresa(slug: string): Promise<Empresa | undefined> {
  const editada = await prisma.empresa.findUnique({ where: { slug } });
  if (editada) return editada;

  const publicadas = await listarEmpresas();
  return publicadas.find((empresa) => empresa.slug === slug);
}

/** As vagas de UMA pessoa. O `_count` pede ao banco sÃ³ o NÃšMERO de
    candidaturas de cada uma, sem trazer as linhas. */
export async function listarVagasDoAutor(autorId: string) {
  return prisma.vaga.findMany({
    where: { autorId, arquivada: false },
    orderBy: { criadaEm: "desc" },
    include: { _count: { select: { candidaturas: true } } },
  });
}
