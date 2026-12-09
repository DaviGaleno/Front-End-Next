import Link from "next/link";
import MenuLink from "./MenuLink";

export default function Cabecalho() {
  return (
    <header className="cabecalho">
      <Link href="/" className="marca">
        <span className="marca-leque" aria-hidden="true"><span /></span>
        Leque de Vagas
      </Link>
      <nav aria-label="Menu principal">
        <MenuLink href="/">Início</MenuLink>
        <MenuLink href="/vagas">Vagas</MenuLink>
        <MenuLink href="/empresas">Empresas</MenuLink>
        <MenuLink href="/entrar">Entrar</MenuLink>
        <MenuLink href="/painel">Minha área</MenuLink>
        <MenuLink href="/sobre">Sobre</MenuLink>
        <MenuLink href="/termos">Termos</MenuLink>
      </nav>
    </header>
  );
}
