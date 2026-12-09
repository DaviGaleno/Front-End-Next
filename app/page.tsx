import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { listarVagas, listarEmpresas } from "@/lib/api";
import banner from "@/public/inicio/banner-vagas.webp";
import estilos from "./inicio.module.css";

const descricao = "O Leque de Vagas reúne oportunidades de tecnologia para quem está começando ou mudando de carreira.";

export const metadata: Metadata = { description: descricao };

export default async function Home() {
  const [vagas, empresas] = await Promise.all([listarVagas(), listarEmpresas()]);

  const paraIniciante = vagas.filter((vaga) => vaga.aceitaIniciante).length;

  return (
    <div className={estilos.inicio}>
      <section className={estilos.banner} aria-labelledby="titulo-inicio">
        <div className={estilos.apresentacao}>
          <h1 id="titulo-inicio">Encontre sua próxima vaga em tecnologia</h1>
          <p>{descricao}</p>
          <Link href="/vagas" className={estilos.primario}>Ver vagas abertas</Link>
        </div>
        <Image
          src={banner}
          alt=""
          sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 1039px) 42vw, 425px"
          className={estilos.ilustracao}
        />
      </section>
      <p>
        São {vagas.length} vagas abertas de {empresas.length} empresas, e {paraIniciante} aceitam iniciantes.
      </p>
      <p><Link href="/empresas">Conhecer as empresas</Link></p>
    </div>
  );
}
