"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { EsquemaDaEmpresa } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import type { Estado } from "@/lib/tipos";

export async function salvarEmpresa(
  slug: string,
  anterior: Estado,
  dados: FormData,
): Promise<Estado> {
  const analise = EsquemaDaEmpresa.safeParse(Object.fromEntries(dados));
  if (!analise.success) {
    return { ok: false, erros: porCampo(analise.error), valores: valoresDe(dados) };
  }

  await prisma.empresa.upsert({
    where: { slug },
    update: analise.data,
    create: { slug, ...analise.data },
  });

  revalidatePath("/empresas/" + slug);
  revalidatePath("/empresas");
  return { ok: true, erros: {}, valores: {}, mensagem: "Perfil salvo." };
}