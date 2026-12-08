export default function Filtros({
  busca,
  aoMudarBusca,
  area,
  aoMudarArea,
  aceitaIniciante,
  aoMudarIniciante,
  areas,
  vagasPorArea,
}: {
  busca: string;
  aoMudarBusca: (valor: string) => void;
  area: string;
  aoMudarArea: (valor: string) => void;
  aceitaIniciante: boolean;
  aoMudarIniciante: (valor: boolean) => void;
  areas: string[];
  vagasPorArea: Record<string, number>;
}) {
  const classeDoChip =
    "rounded-full border border-borda px-3 py-1.5 text-suave aria-pressed:border-principal aria-pressed:font-semibold aria-pressed:text-principal";

  return (
    <div className="my-4 grid gap-3">
      <label className="sr-only" htmlFor="busca">
        Buscar vaga
      </label>
      <input
        id="busca"
        type="search"
        placeholder="Buscar por título ou empresa"
        value={busca}
        onChange={(evento) => aoMudarBusca(evento.target.value)}
        className="rounded-lg border border-borda-campo bg-superficie px-3 py-2.5"
      />

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por área">
        {areas.map((nome) => (
          <button
            key={nome}
            type="button"
            aria-pressed={nome === area}
            onClick={() => aoMudarArea(nome)}
            className={classeDoChip}
          >
            {nome}
            {nome !== "Todas" && ` (${vagasPorArea[nome] ?? 0})`}
          </button>
        ))}
      </div>

      <div role="group" aria-label="Filtrar por oportunidade para iniciantes">
        <button
          type="button"
          aria-pressed={aceitaIniciante}
          onClick={() => aoMudarIniciante(!aceitaIniciante)}
          className={classeDoChip}
        >
          Aceita iniciante
        </button>
      </div>
    </div>
  );
}
