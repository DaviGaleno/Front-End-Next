"use client";

import Botao from "@/components/ui/Botao";

export default function ErroDaVaga({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
    return (
    <div className="rounded-xl border border-dashed border-borda-campo p-6">
      <h1>Não conseguimos carregar esta vaga</h1>

      {/* Português de gente. NÃO mostre error.message para quem usa o site:
          "fetch failed" não ajuda ninguém e ainda assusta. O digest é um
          identificador que você cruza com o log do servidor. */}
      <p>
        A conexão com a nossa fonte de dados falhou. Isso costuma ser
        momentâneo.
      </p>
      {/* Era a .tecnico, #71717a: 4,12 : 1 no escuro, e reprovava desde a
          aula 04 sem ninguém ver — o erro quase nunca aparece. */}
      {error.digest && <p className="font-mono text-xs text-suave">id do erro: {error.digest}</p>}

      <Botao variante="secundario" onClick={() => retry()}>
        Tentar de novo
      </Botao>
    </div>
    );
}
