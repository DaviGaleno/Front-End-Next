import type { Candidatura, CandidaturaComVaga, Empresa, Numeros, Pessoa, Vaga, VagaEntrada } from "@/lib/tipos";

const API = "https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/equipe/front-end-next";

async function ler<T>(caminho: string, etiqueta?: string): Promise<T | undefined> {
  const resposta = await fetch(API + caminho, etiqueta
    ? { next: { revalidate: 60, tags: [etiqueta] } }
    : { cache: "no-store" });
  if (resposta.status === 404) return undefined;
  if (!resposta.ok) throw new Error("Não foi possível consultar a API de vagas.");
  return resposta.json();
}

async function exigir<T>(caminho: string, etiqueta?: string): Promise<T> {
  const dado = await ler<T>(caminho, etiqueta);
  if (dado === undefined) throw new Error("A API de vagas não encontrou o recurso.");
  return dado;
}

type Resultado<T> =
  | { ok: true; dado: T }
  | { ok: false; status: number; erros: Record<string, string>; mensagem: string };

async function gravar<T>(metodo: string, caminho: string, corpo?: unknown): Promise<Resultado<T>> {
  const mensagem = "Não foi possível concluir a solicitação.";
  try {
    const resposta = await fetch(API + caminho, {
      method: metodo,
      cache: "no-store",
      headers: corpo === undefined ? undefined : { "Content-Type": "application/json" },
      body: corpo === undefined ? undefined : JSON.stringify(corpo),
    });
    if (resposta.status === 204) return { ok: true, dado: null as T };
    if (resposta.status >= 500) return { ok: false, status: resposta.status, erros: {}, mensagem };
    const json = await resposta.json();
    if (resposta.ok) return { ok: true, dado: json };
    return { ok: false, status: resposta.status, erros: json.campos ?? {}, mensagem: json.erro ?? mensagem };
  } catch {
    return { ok: false, status: 503, erros: {}, mensagem };
  }
}

export function buscarNumeros() {
  return exigir<Numeros>("/numeros", "vagas");
}

export type FiltrosDeVagas = {
  busca?: string;
  area?: string;
  senioridade?: string;
  iniciante?: "true" | "false";
};

export function listarVagas(filtros: FiltrosDeVagas = {}) {
  const parametros = new URLSearchParams();
  for (const [nome, valor] of Object.entries(filtros)) {
    if (valor) parametros.set(nome, valor);
  }
  const query = parametros.toString();
  return exigir<Vaga[]>(query ? `/vagas?${query}` : "/vagas", "vagas");
}

export async function buscarVaga(id: string) {
  const vaga = await ler<Vaga>(`/vagas/${encodeURIComponent(id)}`, "vagas");
  return vaga?.arquivada ? undefined : vaga;
}

export function buscarVagaParaGerenciar(id: string) {
  return ler<Vaga>(`/vagas/${encodeURIComponent(id)}`);
}

export function guardarVaga(vaga: VagaEntrada & { autorId: string }) {
  return gravar<Vaga>("POST", "/vagas", vaga);
}

export function editarVaga(id: string, vaga: VagaEntrada) {
  return gravar<Vaga>("PUT", `/vagas/${encodeURIComponent(id)}`, vaga);
}

export function definirArquivamentoDaVaga(id: string, arquivada: boolean) {
  return gravar<Vaga>("PATCH", `/vagas/${encodeURIComponent(id)}`, { arquivada });
}

export function apagarVaga(id: string) {
  return gravar<null>("DELETE", `/vagas/${encodeURIComponent(id)}`);
}

export function listarVagasDoAutor(autorId: string) {
  const filtros = new URLSearchParams({ autor: autorId, arquivada: "todas" });
  return exigir<Vaga[]>(`/vagas?${filtros}`);
}

export function listarEmpresas() {
  return exigir<Empresa[]>("/empresas", "empresas");
}

export function buscarEmpresa(slug: string) {
  return ler<Empresa>(`/empresas/${encodeURIComponent(slug)}`, "empresas");
}

export function editarEmpresa(slug: string, perfil: Omit<Empresa, "slug">) {
  return gravar<Empresa>("PUT", `/empresas/${encodeURIComponent(slug)}`, perfil);
}

export function guardarCandidatura(
  { vagaId, ...candidatura }: Pick<Candidatura, "vagaId" | "nome" | "email" | "habilidades">,
  pessoaId: string,
) {
  return gravar<Candidatura>("POST", `/vagas/${encodeURIComponent(vagaId)}/candidaturas`, { ...candidatura, pessoaId });
}

export function listarCandidaturasDe(pessoaId: string) {
  return exigir<CandidaturaComVaga[]>(`/pessoas/${encodeURIComponent(pessoaId)}/candidaturas`);
}

export function buscarCandidatura(id: string) {
  return ler<CandidaturaComVaga>(`/candidaturas/${encodeURIComponent(id)}`);
}

export function apagarCandidatura(id: string) {
  return gravar<null>("DELETE", `/candidaturas/${encodeURIComponent(id)}`);
}

export function guardarPessoa(pessoa: { nome: string; email: string; senha: string; papel: "candidata" }) {
  return gravar<Pessoa>("POST", "/pessoas", pessoa);
}

export function verificarCredenciais(credenciais: { email: string; senha: string }) {
  return gravar<Pessoa>("POST", "/sessoes", credenciais);
}

export function buscarPessoa(id: string) {
  return ler<Pessoa>(`/pessoas/${encodeURIComponent(id)}`);
}

export function apagarPessoa(id: string) {
  return gravar<null>("DELETE", `/pessoas/${encodeURIComponent(id)}`);
}
