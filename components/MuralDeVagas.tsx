"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Filtros from "./Filtros";
import CardDeVaga from "./CardDeVaga";
import type { Vaga } from "@/lib/tipos";

function normalizar(texto: string) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR");
}

export default function MuralDeVagas({
  vagas,
  vagasPorArea,
}: {
  vagas: Vaga[];
  vagasPorArea: Record<string, number>;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const busca = searchParams.get("busca") ?? "";
  const area = searchParams.get("area") ?? "Todas";
  const aceitaIniciante = searchParams.get("iniciante") === "1";
  const areas = ["Todas", ...new Set(vagas.map((vaga) => vaga.area))];

  function atualizarParametro(chave: string, valor: string) {
    const parametros = new URLSearchParams(searchParams.toString());
    if (valor) parametros.set(chave, valor);
    else parametros.delete(chave);

    const query = parametros.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  const termo = normalizar(busca.trim());
  const visiveis = vagas.filter((vaga) => {
    const textoDaVaga = normalizar(
      `${vaga.titulo} ${vaga.empresa} ${vaga.area} ${vaga.senioridade} ${vaga.local}`,
    );
    const bateBusca = textoDaVaga.includes(termo);
    const bateArea = area === "Todas" || vaga.area === area;
    const bateIniciante = !aceitaIniciante || vaga.aceitaIniciante;
    return bateBusca && bateArea && bateIniciante;
  });

  const aceitamIniciante = visiveis.filter((vaga) => vaga.aceitaIniciante).length;

  return (
    <section>
      <Filtros
        busca={busca}
        aoMudarBusca={(valor) => atualizarParametro("busca", valor)}
        area={area}
        aoMudarArea={(valor) => atualizarParametro("area", valor === "Todas" ? "" : valor)}
        aceitaIniciante={aceitaIniciante}
        aoMudarIniciante={(valor) => atualizarParametro("iniciante", valor ? "1" : "")}
        areas={areas}
        vagasPorArea={vagasPorArea}
      />

      <p className="text-sm text-suave" aria-live="polite">
        <strong>{visiveis.length}</strong> de {vagas.length} vagas ·{" "}
        <strong>{aceitamIniciante}</strong> aceitam quem está começando
      </p>

      {visiveis.length === 0 ? (
        <p>Nenhuma vaga com esse filtro. Tente outra palavra.</p>
      ) : (
        <ul className="lista">
          {visiveis.map((vaga) => (
            <CardDeVaga key={vaga.id} vaga={vaga} />
          ))}
        </ul>
      )}
    </section>
  );
}
