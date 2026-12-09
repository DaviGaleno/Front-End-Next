"use client";

import { useActionState } from "react";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import AreaDeTexto from "@/components/ui/AreaDeTexto";
import Campo from "@/components/ui/Campo";
import { ESTADO_INICIAL, type Estado, type VagaEntrada } from "@/lib/tipos";

export default function FormularioDeVaga({ empresa, acao, vaga }: {
  empresa: string;
  acao: (anterior: Estado, dados: FormData) => Promise<Estado>;
  vaga?: VagaEntrada;
}) {
  const [estado, acaoDoForm] = useActionState(acao, ESTADO_INICIAL);
  const { erros, valores } = estado;

  return (
    <form action={acaoDoForm} className="grid max-w-xl gap-4" noValidate>
      <Campo rotulo="Título" name="titulo" defaultValue={valores.titulo ?? vaga?.titulo} erro={erros.titulo} />
      <p className="m-0">Empresa: {empresa}</p>
      <label className="flex w-fit items-center gap-2">
        <input
          type="checkbox"
          name="aceitaIniciante"
          defaultChecked={valores.titulo === undefined ? vaga?.aceitaIniciante : valores.aceitaIniciante === "on"}
        />
        Aceita quem está começando
      </label>
      <Campo rotulo="Área" name="area" defaultValue={valores.area ?? vaga?.area} erro={erros.area} />
      <Campo rotulo="Senioridade" name="senioridade" defaultValue={valores.senioridade ?? vaga?.senioridade} erro={erros.senioridade} />
      <Campo rotulo="Local" name="local" defaultValue={valores.local ?? vaga?.local} erro={erros.local} />
      <AreaDeTexto rotulo="Descrição" name="descricao" defaultValue={valores.descricao ?? vaga?.descricao} erro={erros.descricao} />
      {estado.mensagem && <p role="alert" className="m-0 text-erro">{estado.mensagem}</p>}
      <div>
        <BotaoDeEnviar enviando={vaga ? "Salvando…" : "Publicando…"}>
          {vaga ? "Salvar vaga" : "Publicar vaga"}
        </BotaoDeEnviar>
      </div>
    </form>
  );
}
