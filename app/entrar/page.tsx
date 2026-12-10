import Link from "next/link";
import Campo from "@/components/ui/Campo";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { entrar } from "./acoes";
import estilos from "./entrar.module.css";

export default async function Entrar({ searchParams }: {
  searchParams: Promise<{ erro?: string }>;
}) {
  const { erro } = await searchParams;
  return (
    <section className={estilos.cartao} aria-labelledby="titulo-entrar">
      <header className={estilos.banner}>
        <h1 id="titulo-entrar">Entrar no Leque de Vagas</h1>
        <p>Acesse sua área para acompanhar candidaturas ou gerenciar vagas.</p>
      </header>
      <form className={`${estilos.formulario} grid gap-4`} action={entrar}>
        <Campo rotulo="E-mail" name="email" type="email" autoComplete="email" className="min-w-0" required />
        <Campo rotulo="Senha" name="senha" type="password" autoComplete="current-password" className="min-w-0" required />
        {erro && <p role="alert" className="m-0 rounded-lg border border-erro p-3 text-sm text-erro">
          {erro === "credenciais" ? "E-mail ou senha não conferem." : "Não foi possível entrar. Tente novamente."}
        </p>}
        <BotaoDeEnviar enviando="Entrando…">Entrar</BotaoDeEnviar>
      </form>
      <footer className={estilos.rodape}>
        <Link href="/cadastro" className="font-semibold text-foco">Criar conta de candidata</Link>
      </footer>
    </section>
  );
}
