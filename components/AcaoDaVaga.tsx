"use client";

import { useActionState, useState } from "react";
import { gerenciarVaga } from "@/app/vagas/acoes";
import { ESTADO_INICIAL } from "@/lib/tipos";
import BotaoDeEnviar from "./BotaoDeEnviar";
import Botao from "./ui/Botao";

const textos = {
  arquivar: { botao: "Arquivar", carregando: "Arquivando…" },
  desarquivar: { botao: "Desarquivar", carregando: "Desarquivando…" },
  apagar: { botao: "Confirmar exclusão", carregando: "Apagando…" },
};

export default function AcaoDaVaga({ id, titulo, operacao }: {
  id: string;
  titulo: string;
  operacao: keyof typeof textos;
}) {
  const [estado, acao, pendente] = useActionState(gerenciarVaga.bind(null, operacao), ESTADO_INICIAL);
  const [confirmando, setConfirmando] = useState(false);
  const { botao, carregando } = textos[operacao];
  const exclusao = operacao === "apagar";

  if (exclusao && !confirmando) {
    return <Botao variante="perigo" onClick={() => setConfirmando(true)}>Apagar</Botao>;
  }

  return (
    <form action={acao}>
      <input type="hidden" name="id" value={id} />
      {exclusao && <p role="status" className="mt-0 text-sm">Apagar “{titulo}” e todas as suas candidaturas?</p>}
      <div className="flex flex-wrap gap-2">
        <BotaoDeEnviar variante={exclusao ? "perigo" : "secundario"} enviando={carregando}>
          {botao}
        </BotaoDeEnviar>
        {exclusao && (
          <Botao variante="secundario" disabled={pendente} onClick={() => setConfirmando(false)}>Cancelar</Botao>
        )}
      </div>
      {estado.mensagem && <p role="alert" className="text-sm text-erro">{estado.mensagem}</p>}
    </form>
  );
}
