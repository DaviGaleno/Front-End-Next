import type { Vaga } from "@/lib/tipos";

export default function CardDeVaga({ vaga }: { vaga: Vaga }) {
  return (
    <article className="cartao">
      <h3>{vaga.titulo}</h3>
      <p>{vaga.empresa} · {vaga.local}</p>
    </article>
  );
}
