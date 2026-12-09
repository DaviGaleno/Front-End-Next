import { Suspense } from "react";
import { buscarNumeros, listarVagas, type FiltrosDeVagas } from "@/lib/api";
import MuralDeVagas from "@/components/MuralDeVagas";
import NumerosDoCatalogo from "@/components/NumerosDoCatalogo";
import NumerosEsqueleto from "@/components/NumerosEsqueleto";
import ListaEsqueleto from "@/components/ListaEsqueleto";

type BuscaNaUrl = Promise<Record<string, string | string[] | undefined>>;

function texto(valor: string | string[] | undefined) {
  return (Array.isArray(valor) ? valor[0] : valor)?.trim() || undefined;
}

export default async function Vagas({ searchParams }: { searchParams: BuscaNaUrl }) {
  const query = await searchParams;
  const iniciante = texto(query.iniciante);
  const filtros: FiltrosDeVagas = {
    busca: texto(query.busca),
    area: texto(query.area),
    senioridade: texto(query.senioridade),
    iniciante: iniciante === "1" || iniciante === "true" ? "true"
      : iniciante === "false" ? "false" : undefined,
  };
  return (
    <>
      <h1>Vagas</h1>

      <Suspense fallback={<NumerosEsqueleto />}>
        <NumerosDoCatalogo />
      </Suspense>

      <Suspense key={JSON.stringify(filtros)} fallback={<ListaEsqueleto />}>
        <ListagemDeVagas filtros={filtros} />
      </Suspense>
    </>
  );
}

async function ListagemDeVagas({ filtros }: { filtros: FiltrosDeVagas }) {
  const [vagas, numeros] = await Promise.all([
    listarVagas(filtros),
    buscarNumeros().catch(() => undefined),
  ]);
  const temFiltros = Object.values(filtros).some(Boolean);
  const vagasParaOpcoes = !numeros && temFiltros
    ? await listarVagas().catch(() => vagas)
    : vagas;

  return <MuralDeVagas vagas={vagas} filtros={filtros} numeros={numeros} vagasParaOpcoes={vagasParaOpcoes} />;
}
