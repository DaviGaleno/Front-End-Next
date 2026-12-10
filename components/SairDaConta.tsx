"use client";

import { useActionState } from "react";
import { sair } from "@/app/painel/acoes";
import { ESTADO_INICIAL } from "@/lib/tipos";
import BotaoDeEnviar from "./BotaoDeEnviar";

export default function SairDaConta() {
  const [estado, acao] = useActionState(sair, ESTADO_INICIAL);
  return (
    <form action={acao}>
      <BotaoDeEnviar variante="secundario" enviando="Saindo…">Sair</BotaoDeEnviar>
      {estado.mensagem && <p role="alert" className="text-sm text-erro">{estado.mensagem}</p>}
    </form>
  );
}
