import type { FiltrosDeVagas } from "@/lib/api";
import type { Numeros, Vaga } from "@/lib/tipos";
import Filtros from "./Filtros";
import CardDeVaga from "./CardDeVaga";

export default function MuralDeVagas({ vagas, filtros, numeros, vagasParaOpcoes }: {
  vagas: Vaga[];
  filtros: FiltrosDeVagas;
  numeros?: Numeros;
  vagasParaOpcoes: Vaga[];
}) {
  return (
    <section aria-label="Resultados do mural">
      <Filtros filtros={filtros} numeros={numeros} vagasParaOpcoes={vagasParaOpcoes} />
      <p className="text-sm text-suave" aria-live="polite">
        <strong>{vagas.length}</strong>{numeros ? ` de ${numeros.total} vagas` : " vagas encontradas"}
      </p>
      {vagas.length === 0 ? (
        <p>Nenhuma vaga com esses filtros.</p>
      ) : (
        <ul className="lista">
          {vagas.map((vaga) => (
            <li key={vaga.id}><CardDeVaga vaga={vaga} /></li>
          ))}
        </ul>
      )}
    </section>
  );
}
