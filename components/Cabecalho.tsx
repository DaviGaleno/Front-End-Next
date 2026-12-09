import MenuLink from "./MenuLink";

export default function Cabecalho() {
  return (
    <header className="cabecalho">
      <strong>Leque de Vagas</strong>
      <nav>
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
