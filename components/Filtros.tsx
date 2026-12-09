import Form from "next/form";
import Link from "next/link";
import type { FiltrosDeVagas } from "@/lib/api";
import type { Numeros, Vaga } from "@/lib/tipos";
import Botao from "./ui/Botao";

function endereco(filtros: FiltrosDeVagas) {
  const parametros = new URLSearchParams();
  for (const [chave, valor] of Object.entries(filtros)) {
    if (valor) parametros.set(chave, valor);
  }
  const query = parametros.toString();
  return query ? `/vagas?${query}` : "/vagas";
}

const classeDoChip =
  "rounded-full border border-borda px-3 py-1.5 text-sm text-suave no-underline hover:bg-superficie aria-[current=true]:border-principal aria-[current=true]:font-semibold aria-[current=true]:text-principal";

export default function Filtros({ filtros, numeros, vagasParaOpcoes }: {
  filtros: FiltrosDeVagas;
  numeros?: Numeros;
  vagasParaOpcoes: Vaga[];
}) {
  const grupos = [
    { chave: "area", nome: "Área", contagens: numeros?.porArea },
    { chave: "senioridade", nome: "Senioridade", contagens: numeros?.porSenioridade },
  ] as const;

  return (
    <div className="my-4 grid gap-3">
      <Form key={filtros.busca} action="/vagas" scroll={false} className="flex flex-wrap items-center gap-2">
        <label className="sr-only" htmlFor="busca">Buscar vaga</label>
        <input
          id="busca"
          name="busca"
          type="search"
          placeholder="Buscar por título ou empresa"
          defaultValue={filtros.busca}
          className="min-w-0 basis-48 grow rounded-lg border border-borda-campo bg-superficie px-3 py-2.5"
        />
        {filtros.area && <input type="hidden" name="area" value={filtros.area} />}
        {filtros.senioridade && <input type="hidden" name="senioridade" value={filtros.senioridade} />}
        {filtros.iniciante && <input type="hidden" name="iniciante" value={filtros.iniciante} />}
        <Botao type="submit" variante="secundario">Buscar</Botao>
      </Form>

      {grupos.map(({ chave, nome, contagens }) => {
        const atual = filtros[chave];
        const valores = contagens ? Object.keys(contagens) : vagasParaOpcoes.map((vaga) => vaga[chave]);
        const opcoes = [...new Set(atual ? [...valores, atual] : valores)]
          .sort((a, b) => a.localeCompare(b, "pt-BR"));
        return (
          <div key={chave} className="grid gap-1">
            <p className="m-0 text-sm font-medium">{nome}</p>
            <div className="flex flex-wrap gap-2" role="group" aria-label={nome}>
              <Link href={endereco({ ...filtros, [chave]: undefined })} scroll={false} aria-current={!atual} className={classeDoChip}>
                Todas
              </Link>
              {opcoes.map((opcao) => (
                <Link key={opcao} href={endereco({ ...filtros, [chave]: opcao })} scroll={false} prefetch={false}
                  aria-current={atual === opcao} className={classeDoChip}>
                  {opcao}{contagens && ` (${contagens[opcao] ?? 0})`}
                </Link>
              ))}
            </div>
          </div>
        );
      })}

      <div role="group" aria-label="Filtrar por oportunidade para iniciantes">
        <Link
          href={endereco({ ...filtros, iniciante: filtros.iniciante === "true" ? undefined : "true" })}
          scroll={false}
          aria-current={filtros.iniciante === "true"}
          className={`inline-block ${classeDoChip}`}
        >
          Aceita iniciante
        </Link>
      </div>
    </div>
  );
}
