import { buscarNumeros } from "@/lib/api";

export default async function NumerosDoCatalogo() {
  const numeros = await buscarNumeros().catch(() => undefined);
  if (!numeros) {
    return <p role="status" className="text-sm text-suave">Contagens do catálogo indisponíveis no momento.</p>;
  }

  return (
    <p className="text-sm text-suave">
      <strong>{numeros.total}</strong> vagas abertas ·{" "}
      <strong>{numeros.aceitamIniciante}</strong> aceitam quem está começando
    </p>
  );
}
