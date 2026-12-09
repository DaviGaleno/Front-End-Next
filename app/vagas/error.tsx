"use client";

import Botao from "@/components/ui/Botao";

export default function ErroDoMural({ retry }: { retry: () => void }) {
  return (
    <section className="rounded-xl border border-dashed border-borda-campo p-6">
      <h1>Não conseguimos carregar as vagas</h1>
      <p role="alert">Tente consultar o mural novamente.</p>
      <Botao variante="secundario" onClick={retry}>Tentar de novo</Botao>
    </section>
  );
}
