import { useId, type ComponentProps } from "react";

type Props = ComponentProps<"input"> & { rotulo: string; erro?: string };

export default function Campo({
  id,
  rotulo,
  erro,
  className = "",
  "aria-describedby": descricao,
  ...props
}: Props) {
  const idGerado = useId();
  const idDoCampo = id ?? idGerado;
  const idDoErro = `${idDoCampo}-erro`;

  return (
    <div className="grid gap-1">
      <label htmlFor={idDoCampo} className="text-sm text-suave">{rotulo}</label>
      <input
        {...props}
        id={idDoCampo}
        aria-invalid={erro ? true : props["aria-invalid"]}
        aria-describedby={erro ? [descricao, idDoErro].filter(Boolean).join(" ") : descricao}
        className={`rounded-lg border border-borda-campo bg-superficie px-3 py-2.5 aria-[invalid=true]:border-erro ${className}`}
      />
      {erro && <p id={idDoErro} className="m-0 text-sm text-erro">{erro}</p>}
    </div>
  );
}
