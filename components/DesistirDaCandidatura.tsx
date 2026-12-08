"use client";

import { useActionState, type FormEvent } from "react";
import type { Estado } from "@/lib/tipos";
import { ESTADO_INICIAL } from "@/lib/tipos";

type AcaoDeDesistencia = (
  estadoAnterior: Estado,
  dados: FormData,
) => Promise<Estado>;

export default function DesistirDaCandidatura({
  acao,
  pergunta,
}: {
  acao: AcaoDeDesistencia;
  pergunta: string;
}) {
  const [estado, enviar, pendente] = useActionState(acao, ESTADO_INICIAL);

  function confirmar(evento: FormEvent<HTMLFormElement>) {
    if (!window.confirm(pergunta)) evento.preventDefault();
  }

  return (
    <form action={enviar} onSubmit={confirmar} className="p-4">
      <button
        type="submit"
        disabled={pendente}
        className="rounded-lg border border-erro px-3 py-2 font-medium text-erro disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pendente ? "Desistindo…" : "Desistir"}
      </button>
      {estado.mensagem && (
        <p role="alert" className="text-sm text-erro">
          {estado.mensagem}
        </p>
      )}
    </form>
  );
}
