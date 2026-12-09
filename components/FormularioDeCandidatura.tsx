"use client";

import { useActionState, useId } from "react";
import { enviarCandidatura } from "@/app/vagas/[id]/acoes";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { ESTADO_INICIAL } from "@/lib/tipos";
import type { Vaga } from "@/lib/tipos";

const HABILIDADES = ["HTML", "CSS", "JavaScript", "React", "SQL"];

export default function FormularioDeCandidatura({ vaga }: { vaga: Vaga }) {
  const [estado, acaoDoForm] = useActionState(enviarCandidatura, ESTADO_INICIAL);
  const idDoErro = useId();

  if (estado.ok) {
    return (
      <div role="status" className="rounded-xl border border-sucesso bg-sucesso-fundo p-4 text-sucesso">
        <h3 className="m-0 font-semibold">Candidatura enviada</h3>
        <p className="mb-0">A {vaga.empresa} vai receber o seu contato.</p>
      </div>
    );
  }

  return (
    <form action={acaoDoForm} className="grid max-w-xl gap-4" noValidate>
      <input type="hidden" name="vagaId" value={vaga.id} />

      <p className="m-0 text-sm text-suave">
        Você se candidata com o nome e o e-mail da sua conta.
      </p>

      <fieldset
        aria-describedby={estado.erros.habilidades ? idDoErro : undefined}
        className="grid gap-2 rounded-xl border border-borda p-4"
      >
        <legend className="px-1 font-medium">Habilidades</legend>
        {HABILIDADES.map((h) => (
          <label key={h} className="flex w-fit items-center gap-2">
            <input
              type="checkbox"
              name="habilidades"
              value={h}
              className="size-4 accent-principal"
            />
            {h}
          </label>
        ))}
      </fieldset>

      {estado.erros.habilidades && (
        <p id={idDoErro} className="m-0 text-sm text-erro">
          {estado.erros.habilidades}
        </p>
      )}

      <div>
        <BotaoDeEnviar>Enviar candidatura</BotaoDeEnviar>
      </div>

      {estado.mensagem && (
        <p role="alert" className="m-0 text-sm text-erro">
          {estado.mensagem}
        </p>
      )}
    </form>
  );
}