import type { Vaga, Empresa, Candidatura } from "@/lib/tipos";
import { prisma } from "@/lib/prisma";
import vagasPublicadas from "@/dados/vagas.json";
import empresasPublicadas from "@/dados/empresas.json";

async function buscarVagasPublicadas(): Promise<Vaga[]> {
  return vagasPublicadas;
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

export async function arquivarVaga(id: string): Promise<void> {
  const existente = await prisma.vaga.findUnique({ where: { id } });

  if (existente) {
    await prisma.vaga.update({
      where: { id },
      data: { arquivada: true },
    });
    return;
  }

  const publicada = (await buscarVagasPublicadas()).find((vaga) => vaga.id === id);
  if (!publicada) {
    throw new Error(`A vaga ${id} não existe mais.`);
  }

  await prisma.vaga.create({
    data: { ...publicada, arquivada: true },
  });
}

export async function buscarVaga(id: string): Promise<Vaga | undefined> {
  const vagas = await listarVagas();
  return vagas.find((vaga) => vaga.id === id);
}

export async function listarEmpresas(): Promise<Empresa[]> {
  const editadas = await prisma.empresa.findMany();
  const publicadas: Empresa[] = empresasPublicadas;
  const empresasPorSlug = new Map(publicadas.map((empresa) => [empresa.slug, empresa]));
  for (const empresa of editadas) empresasPorSlug.set(empresa.slug, empresa);
  return [...empresasPorSlug.values()];
}

export async function guardarVaga(vaga: Vaga): Promise<void> {
  await prisma.vaga.create({ data: vaga });
}

export async function buscarEmpresa(slug: string): Promise<Empresa | undefined> {
  const editada = await prisma.empresa.findUnique({ where: { slug } });
  if (editada) return editada;

  const publicadas = await listarEmpresas();
  return publicadas.find((empresa) => empresa.slug === slug);
}

export async function guardarCandidatura(candidatura: Candidatura): Promise<void> {
  await prisma.candidatura.create({
    data: {
      id: candidatura.id,
      vagaId: candidatura.vagaId,
      nome: candidatura.nome,
      email: candidatura.email,
      habilidades: JSON.stringify(candidatura.habilidades),
      criadaEm: new Date(candidatura.enviadaEm),
    },
  });
}