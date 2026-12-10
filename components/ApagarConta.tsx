"use client";

import { useActionState, useState } from "react";
import { apagarMinhaConta } from "@/app/painel/acoes-conta";
import { ESTADO_INICIAL } from "@/lib/tipos";
import BotaoDeEnviar from "./BotaoDeEnviar";
import Botao from "./ui/Botao";

export default function ApagarConta() {
  const [confirmando, setConfirmando] = useState(false);
  const [estado, acao, pendente] = useActionState(apagarMinhaConta, ESTADO_INICIAL);

  if (estado.ok) {
    return <p role="status" className="text-sm text-sucesso">{estado.mensagem}</p>;
  }

  if (!confirmando) {
    return <Botao variante="perigo" onClick={() => setConfirmando(true)}>Apagar minha conta</Botao>;
  }

  return (
    <form action={acao} className="grid gap-3 rounded-xl border border-erro p-4">
      <input type="hidden" name="confirmacao" value="apagar" />
      <p role="status" className="m-0 text-sm">Apagar sua conta e todas as suas candidaturas? Essa ação é definitiva.</p>
      <div className="flex flex-wrap gap-2">
        <BotaoDeEnviar variante="perigo" enviando="Apagando conta…">Confirmar exclusão da conta</BotaoDeEnviar>
        <Botao variante="secundario" disabled={pendente} onClick={() => setConfirmando(false)}>Cancelar</Botao>
      </div>
      {estado.mensagem && <p role="alert" className="m-0 text-sm text-erro">{estado.mensagem}</p>}
    </form>
  );
}
