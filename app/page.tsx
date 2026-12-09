import type { Metadata } from "next";
import Form from "next/form";
import Image from "next/image";
import Link from "next/link";
import Botao from "@/components/ui/Botao";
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
      <section className={estilos.busca} aria-labelledby="titulo-busca">
        <h2 id="titulo-busca">Busque uma oportunidade</h2>
        <Form action="/vagas" className={estilos.formulario}>
          <label htmlFor="busca-inicio" className="sr-only">Título da vaga ou nome da empresa</label>
          <input id="busca-inicio" name="busca" type="search" placeholder="Título da vaga ou empresa" />
          <Botao type="submit" variante="secundario">Buscar</Botao>
        </Form>
        <ul className={estilos.atalhos} aria-label="Filtros rápidos">
          <li><Link href="/vagas?iniciante=true">Aceita iniciantes</Link></li>
          {["Front-end", "Back-end", "Dados"].map((area) => (
            <li key={area}><Link href={{ pathname: "/vagas", query: { area } }}>{area}</Link></li>
          ))}
        </ul>
      </section>
      <p>
        São {vagas.length} vagas abertas de {empresas.length} empresas, e {paraIniciante} aceitam iniciantes.
      </p>
      <p><Link href="/empresas">Conhecer as empresas</Link></p>
    </div>
  );
}
