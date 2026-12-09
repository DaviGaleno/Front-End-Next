import type { Metadata } from "next";
import Form from "next/form";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import Botao from "@/components/ui/Botao";
import { buscarNumeros, listarEmpresas } from "@/lib/api";
import banner from "@/public/inicio/banner-vagas.webp";
import estilos from "./inicio.module.css";

const descricao = "O Leque de Vagas reúne oportunidades de tecnologia para quem está começando ou mudando de carreira.";

export const metadata: Metadata = { description: descricao };

export default function Home() {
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
      <section aria-labelledby="titulo-numeros">
        <h2 id="titulo-numeros" className={estilos.tituloSecao}>O mural em números</h2>
        <Suspense fallback={<p role="status" className="text-sm text-suave">Carregando os números do mural…</p>}>
          <NumerosDaPaginaInicial />
        </Suspense>
      </section>
      <section className={estilos.empresas} aria-labelledby="titulo-empresas">
        <div>
          <h2 id="titulo-empresas">Conheça as empresas do mural</h2>
          <p>Veja o perfil das equipes e confira as vagas abertas de cada empresa.</p>
        </div>
        <Link href="/empresas" className={estilos.linkEmpresas}>
          Ver empresas <span aria-hidden="true">→</span>
        </Link>
      </section>
    </div>
  );
}

async function NumerosDaPaginaInicial() {
  const [numeros, empresas] = await Promise.allSettled([buscarNumeros(), listarEmpresas()]);
  const indicadores: { rotulo: string; valor: number }[] = [];

  if (numeros.status === "fulfilled") {
    indicadores.push(
      { rotulo: "Vagas abertas", valor: numeros.value.total },
      { rotulo: "Vagas para iniciantes", valor: numeros.value.aceitamIniciante },
    );
  }
  if (empresas.status === "fulfilled") {
    indicadores.push({ rotulo: "Empresas cadastradas", valor: empresas.value.length });
  }
  if (indicadores.length === 0) {
    return <p role="status" className="text-sm text-suave">Os números do mural estão indisponíveis no momento.</p>;
  }

  return (
    <dl className={estilos.numeros}>
      {indicadores.map(({ rotulo, valor }) => (
        <div key={rotulo}>
          <dt>{rotulo}</dt>
          <dd>{valor.toLocaleString("pt-BR")}</dd>
        </div>
      ))}
    </dl>
  );
}
