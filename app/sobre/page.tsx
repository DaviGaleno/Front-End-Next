import type { Metadata } from "next";
import Link from "next/link";
import BannerDaPagina from "@/components/BannerDaPagina";

export const metadata: Metadata = {
  title: "Sobre · Leque de Vagas",
};

export default function Sobre() {
  return (
    <section className="grid gap-6 sm:gap-8">
      <BannerDaPagina
        titulo="Sobre o Leque de Vagas"
        descricao="Um mural de oportunidades em tecnologia para quem está começando ou mudando de carreira."
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <section className="rounded-xl border border-borda bg-superficie p-4 sm:p-5">
          <h2 className="m-0">Para quem procura vagas</h2>
          <p className="text-sm text-suave">Encontre vagas por área, senioridade ou pelo filtro que destaca oportunidades para iniciantes.</p>
          <Link href="/vagas" className="font-semibold text-foco">Explorar o mural</Link>
        </section>
        <section className="rounded-xl border border-borda bg-superficie p-4 sm:p-5">
          <h2 className="m-0">Para empresas</h2>
          <p className="text-sm text-suave">Conheça os perfis das equipes e as oportunidades que cada empresa tem em aberto.</p>
          <Link href="/empresas" className="font-semibold text-foco">Conhecer as empresas</Link>
        </section>
      </div>
      <p className="m-0 border-t border-borda pt-4 text-sm text-suave">
        O Leque de Vagas é um projeto em equipe do curso Introdução ao Next.js. Vagas, perfis e candidaturas são consultados na API oficial do curso.
      </p>
    </section>
  );
}
