import { buscarNumeros } from "@/lib/api";

export default async function NumerosDoCatalogo() {
  const numeros = await buscarNumeros();

  return (
    <p className="numeros text-suave">
      <strong>{numeros.total}</strong> vagas abertas ·{" "}
      <strong>{numeros.aceitamIniciante}</strong> aceitam quem está começando
    </p>
  );
}
