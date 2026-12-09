import Link from "next/link";
import type { Vaga } from "@/lib/tipos";

export default function CardDeVaga({ vaga }: { vaga: Vaga }) {
  return (
    <Link href={`/vagas/${encodeURIComponent(vaga.id)}`}>
      <strong>{vaga.titulo}</strong>
      <span>{vaga.empresa} · {vaga.local}</span>
    </Link>
  );
}
