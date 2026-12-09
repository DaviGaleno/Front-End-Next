"use client";

import { ESTADO_INICIAL } from "@/lib/tipos";
import { useActionState } from "react";
import { criarVaga } from "./acoes";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";

export default function FormularioDeVaga({ empresa }: { empresa: string }) {
  const [estado, acaoDoForm] = useActionState(criarVaga, ESTADO_INICIAL);

  return (
    <form action={acaoDoForm} className="form">
      <label>
        Título
        {/* defaultValue, e NÃO value: com Server Actions o campo volta
            a ser não controlado. `value` sem `onChange` trava o campo. */}
        <input name="titulo" defaultValue={estado.valores.titulo} />
      </label>
      {estado.erros.titulo && <p className="erro">{estado.erros.titulo}</p>}

      <p>Empresa: {empresa}</p>

      <label className="checkbox">
        <input type="checkbox" name="aceitaIniciante" />
        Aceita quem está começando
      </label>

      <label>
        Área
        <input name="area" defaultValue={estado.valores.area} />
      </label>
      {estado.erros.area && <p className="erro">{estado.erros.area}</p>}

      <label>
        Senioridade
        <input name="senioridade" defaultValue={estado.valores.senioridade} />
      </label>
      {estado.erros.senioridade && <p className="erro">{estado.erros.senioridade}</p>}

      <label>
        Local
        <input name="local" defaultValue={estado.valores.local} />
      </label>
      {estado.erros.local && <p className="erro">{estado.erros.local}</p>}

      <label>
        Descrição
        <textarea name="descricao" defaultValue={estado.valores.descricao} />
      </label>
      {estado.erros.descricao && <p className="erro">{estado.erros.descricao}</p>}

      {estado.mensagem && <p role="alert" className="text-erro">{estado.mensagem}</p>}
      <BotaoDeEnviar enviando="Publicando...">Publicar vaga</BotaoDeEnviar>
    </form>
  );
}
