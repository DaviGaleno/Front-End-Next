import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";
import { verificarCredenciais } from "@/lib/api";

const credenciais = z.object({ email: z.email(), senha: z.string().min(1).max(72) });

export const { handlers, auth, signIn, signOut } = NextAuth({
  pages: { signIn: "/entrar" },
  session: { strategy: "jwt" },
  providers: [
    Credentials({
      credentials: { email: {}, senha: { type: "password" } },
      async authorize(dados) {
        const validacao = credenciais.safeParse(dados);
        if (!validacao.success) return null;
        const resposta = await verificarCredenciais(validacao.data);
        if (!resposta.ok) {
          if (resposta.status >= 500) throw new Error(resposta.mensagem);
          return null;
        }
        const { id, nome, email } = resposta.dado;
        return { id, name: nome, email };
      },
    }),
  ],
  callbacks: {
    session({ session, token }) {
      if (token.sub) session.user.id = token.sub;
      return session;
    },
  },
});
