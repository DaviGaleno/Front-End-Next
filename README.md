# Leque de Vagas

Mural de vagas de tecnologia para quem está começando ou migrando de carreira. Projeto do curso Introdução ao Next.js.

## Equipe

| Integrante | Frente |
| --- | --- |
| Cinthya Alves | 1 — Vagas |
| João Victor | 2 — Empresas |
| Elyaquim | 3 — Pessoas e candidaturas |
| Davi Galeno | 4 — Busca e números |

A equipe na API é **front-end-next**. O endereço público na Vercel está pendente de confirmação.

## Rodar localmente

Use Node.js 20.9 ou superior e npm.

1. Instale com `npm ci`.
2. Crie `.env.local` com um `AUTH_SECRET` exclusivo. O valor pode ser gerado com `node -e "console.log(require('node:crypto').randomBytes(32).toString('base64'))"`. Mantenha esse valor privado.
3. Rode `npm run dev` e abra <http://localhost:3000>.
4. Rode `npm run lint` e `npm run build` para validar a entrega.

Na Vercel, configure `AUTH_SECRET` nas variáveis de produção e use a branch `main` para o deploy. O arquivo `.env.local` fica fora do Git.

## Dados e sessão

- O servidor consulta a [API oficial do Leque de Vagas](https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/docs) no endereço da equipe.
- Auth.js usa `POST /sessoes` para conferir as credenciais. O servidor consulta a pessoa pelo ID da sessão para obter o papel e a empresa atuais.
- O cadastro fixa o papel de candidata. A publicação deriva a empresa e o autor da sessão. As leituras usadas para verificar autoria e titularidade são feitas sem cache.
- O mural já guarda busca, área e o filtro para iniciantes na URL. O filtro de senioridade ainda está pendente.
