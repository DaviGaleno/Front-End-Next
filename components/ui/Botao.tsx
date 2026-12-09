import type { ComponentProps } from "react";

const estilos = {
  primario: "border-principal bg-principal text-fundo",
  secundario: "border-borda-campo bg-superficie text-principal",
  perigo: "border-erro text-erro",
};

type Props = ComponentProps<"button"> & { variante?: keyof typeof estilos };

export default function Botao({
  variante = "primario",
  type = "button",
  className = "",
  ...props
}: Props) {
  return (
    <button
      {...props}
      type={type}
      className={`rounded-lg border px-4 py-2 font-medium enabled:cursor-pointer disabled:opacity-60 ${estilos[variante]} ${className}`}
    />
  );
}
