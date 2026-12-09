import Link from "next/link";
import { AuthError } from "next-auth";
import { redirect } from "next/navigation";
import { signIn } from "@/auth";
import Campo from "@/components/ui/Campo";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";

export default async function Entrar({ searchParams }: {
  searchParams: Promise<{ erro?: string }>;
}) {
  const { erro } = await searchParams;
  return (
    <section>
      <h1>Entrar</h1>
      <form className="grid max-w-sm gap-4" action={async (dados) => {
        "use server";
        try {
          await signIn("credentials", {
            email: String(dados.get("email") ?? "").trim(),
            senha: String(dados.get("senha") ?? ""),
            redirectTo: "/painel",
          });
        } catch (falha) {
          if (!(falha instanceof AuthError)) throw falha;
          redirect(falha.type === "CredentialsSignin" ? "/entrar?erro=credenciais" : "/entrar?erro=servico");
        }
      }}>
        <Campo rotulo="E-mail" name="email" type="email" autoComplete="email" required />
        <Campo rotulo="Senha" name="senha" type="password" autoComplete="current-password" required />
        {erro && <p role="alert" className="text-erro">
          {erro === "credenciais" ? "E-mail ou senha não conferem." : "Não foi possível entrar. Tente novamente."}
        </p>}
        <div><BotaoDeEnviar enviando="Entrando…">Entrar</BotaoDeEnviar></div>
      </form>
      <p><Link href="/cadastro">Criar conta de candidata</Link></p>
    </section>
  );
}
