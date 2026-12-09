"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import type { Empresa, Vaga } from "@/lib/tipos";

// A ordem das abas mora numa lista: é ela que as setas percorrem.
const ABAS = ["sobre", "vagas"] as const;
type Aba = (typeof ABAS)[number];

export default function AbasDaEmpresa({
  empresa,
  vagas,
}: {
  empresa: Empresa;
  vagas: Vaga[];
}) {
  const [aba, setAba] = useState<Aba>("sobre");
  const id = useId();
  // As setas mudam o FOCO, e não só o estado: para isso é preciso alcançar o
  // botão de cada aba. Um ref por aba, guardados pelo nome.
  const botoes = useRef<Record<Aba, HTMLButtonElement | null>>({ sobre: null, vagas: null });
  const rotulos: Record<Aba, string> = { sobre: "Sobre", vagas: `Vagas (${vagas.length})` };

  function aoTeclar(evento: KeyboardEvent) {
    if (evento.key !== "ArrowRight" && evento.key !== "ArrowLeft") return;
    evento.preventDefault();
    const passo = evento.key === "ArrowRight" ? 1 : -1;
    // O % dá a volta: depois da última, a primeira.
    const proxima = ABAS[(ABAS.indexOf(aba) + passo + ABAS.length) % ABAS.length];
    setAba(proxima);
    botoes.current[proxima]?.focus();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label={`Perfil de ${empresa.nome}`}
        className="mb-3 flex flex-wrap gap-2"
        onKeyDown={aoTeclar}
      >
        {ABAS.map((nome) => (
          <button
            key={nome}
            ref={(botao) => {
              botoes.current[nome] = botao;
            }}
            type="button"
            role="tab"
            id={`${id}-${nome}`}
            aria-selected={aba === nome}
            aria-controls={`${id}-painel-${nome}`}
            // Só a aba aberta fica no caminho do Tab. A outra, as setas acham.
            tabIndex={aba === nome ? 0 : -1}
            onClick={() => setAba(nome)}
            // A aba aberta se pinta pelo aria-selected: a classe "ativa" não
            // existe mais, e o que o olho vê é o que o leitor de tela diz.
            className="min-h-11 rounded-lg border border-borda bg-superficie px-4 py-2 text-sm font-medium text-principal hover:border-foco aria-selected:border-[#553184] aria-selected:bg-[#553184] aria-selected:text-white"
          >
            {rotulos[nome]}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`${id}-painel-sobre`}
        aria-labelledby={`${id}-sobre`}
        hidden={aba !== "sobre"}
        tabIndex={0}
        className="rounded-xl border border-borda bg-superficie p-4 sm:p-5"
      >
        <p className="mt-0 text-pretty">{empresa.sobre}</p>
        {empresa.site && (
          <a href={empresa.site} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-semibold text-foco">
            Visitar site <span aria-hidden="true">↗</span><span className="sr-only"> (abre em outra aba)</span>
          </a>
        )}
      </div>
      <div role="tabpanel" id={`${id}-painel-vagas`} aria-labelledby={`${id}-vagas`} hidden={aba !== "vagas"} tabIndex={0}>
        {vagas.length === 0 ? (
          <p className="m-0 rounded-xl border border-borda bg-superficie p-4 text-suave">Esta empresa não tem vaga aberta agora.</p>
        ) : (
          <ul className="grid gap-2">
            {vagas.map((vaga) => (
              <li key={vaga.id}>
                <Link href={`/vagas/${encodeURIComponent(vaga.id)}`} className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-borda bg-superficie px-4 py-2 font-medium no-underline hover:border-foco">
                  {vaga.titulo}<span aria-hidden="true" className="text-foco">→</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
