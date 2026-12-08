# Leque de Vagas

AplicaÃ§Ã£o web de vagas de tecnologia para pessoas que estÃ£o migrando de carreira. O objetivo Ã© ajudar a encontrar oportunidades de entrada com mais rapidez, usando busca, filtros por Ã¡rea e informaÃ§Ãµes claras sobre senioridade, local de trabalho e aceitaÃ§Ã£o de iniciantes.

Este Ã© o projeto em equipe desenvolvido para o curso [IntroduÃ§Ã£o ao Next.js](https://aulas.umlequedetecnologia.com.br/cursos/introducao-nextjs), a partir do briefing da professora. O produto tem quatro frentes de trabalho, com responsabilidades individuais e cÃ³digo integrado no mesmo repositÃ³rio.

**RepositÃ³rio da equipe:** [DaviGaleno/Front-End-Next](https://github.com/DaviGaleno/Front-End-Next)

## Equipe e frentes

| Integrante | Frente | Responsabilidade |
| --- | --- | --- |
| Cinthya Alves | 1 â€” Vaga | Dados, exibiÃ§Ã£o, detalhes e publicaÃ§Ã£o de vagas |
| Elyaquim | 2 â€” Empresa | Perfil da empresa, abas e ediÃ§Ã£o de informaÃ§Ãµes |
| JoÃ£o Victor | 3 â€” Pessoa e candidatura | FormulÃ¡rio e envio de candidaturas |
| Davi Galeno | 4 â€” Busca e nÃºmeros | Busca, filtros e contagens do catÃ¡logo |

As frentes sÃ£o partes do mesmo produto: compartilham tipos, dados, rotas e banco de dados, e precisam funcionar juntas.

## Funcionalidades implementadas

- CatÃ¡logo com 12 vagas iniciais e cinco empresas, mantidos nos arquivos JSON em [`dados/`](./dados/).
- Listagem com busca por tÃ­tulo ou empresa, filtro por Ã¡rea e contagens de vagas e oportunidades para iniciantes.
- PÃ¡gina de detalhes da vaga, descriÃ§Ã£o expansÃ­vel e opÃ§Ã£o de copiar o link.
- FormulÃ¡rio para publicar uma vaga, com validaÃ§Ã£o e gravaÃ§Ã£o no banco.
- Perfil da empresa com informaÃ§Ãµes, vagas relacionadas, abas e formulÃ¡rio para editar o perfil.
- FormulÃ¡rio de candidatura com validaÃ§Ã£o de nome e e-mail e seleÃ§Ã£o de habilidades.
- Arquivamento de vagas por Server Action; vagas arquivadas deixam de aparecer no catÃ¡logo.
- PersistÃªncia local com SQLite e Prisma para vagas criadas, empresas editadas, candidaturas e arquivamento.
- PÃ¡ginas institucionais e navegaÃ§Ã£o pelo App Router.

### Situação e próximos passos

A frente 4 recebeu os filtros compartilháveis pela URL, os chips acessíveis, os números da API e os caminhos de arquivamento e desistência previstos no curso. A integração ponta a ponta depende das outras frentes migrarem suas consultas para a API.

**Dependências encontradas nesta cópia:** as páginas e ações do painel importam `lib/sessao.ts`, `app/painel/acoes.ts`, `lib/api.ts` e `components/ui/Botao.tsx`, mas parte desses módulos não está presente na referência `main` consultada. A ação de desistir da frente 4 usa a sessão esperada da aula 7 e requer essa integração para funcionar no painel.

O encerramento da aula 11 também pede remover Prisma, conferir build e lint e publicar. A remoção de Prisma depende das migrações das outras frentes e ainda não foi feita nesta cópia.

## Tecnologias

- Next.js 16 com App Router
- React 19 e TypeScript
- CSS
- Tailwind CSS 4
- Prisma e SQLite
- Zod para validaÃ§Ã£o de formulÃ¡rios

## Executar localmente

Requisitos: Node.js 20 ou superior e npm.

1. Clone o repositÃ³rio e instale as dependÃªncias:

   ```bash
   git clone https://github.com/DaviGaleno/Front-End-Next.git
   cd Front-End-Next
   npm install
   ```

2. Crie o arquivo `.env` a partir do exemplo. No PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

   Em macOS ou Linux:

   ```bash
   cp .env.example .env
   ```

   O exemplo configura o SQLite local com `DATABASE_URL="file:./dev.db"`. NÃ£o envie o `.env` para o Git.

3. Aplique as migrations e inicie o servidor:

   ```bash
   npm run db:migrate
   npm run dev
   ```

4. Abra <http://localhost:3000>.

O comando `npm run dev` tambÃ©m aplica as migrations pendentes antes de iniciar o Next.js.

## Comandos Ãºteis

| Comando | DescriÃ§Ã£o |
| --- | --- |
| `npm run dev` | Aplica migrations pendentes e inicia o modo de desenvolvimento |
| `npm run db:migrate` | Cria/aplica migrations durante o desenvolvimento |
| `npm run build` | Aplica migrations pendentes e gera o build de produÃ§Ã£o |
| `npm run start` | Inicia o servidor de produÃ§Ã£o apÃ³s o build |

## Rotas principais

| Rota | ConteÃºdo |
| --- | --- |
| `/` | PÃ¡gina inicial |
| `/vagas` | CatÃ¡logo, busca, filtro, contagens e arquivamento |
| `/vagas/[id]` | Detalhes da vaga e formulÃ¡rio de candidatura |
| `/vagas/nova` | PublicaÃ§Ã£o de vaga |
| `/empresas` | Lista de empresas |
| `/empresas/[slug]` | Perfil da empresa e suas vagas |
| `/empresas/[slug]/editar` | EdiÃ§Ã£o do perfil da empresa |
| `/sobre`, `/termos`, `/privacidade` | PÃ¡ginas institucionais |

## OrganizaÃ§Ã£o do projeto

```text
app/          Rotas, layouts e Server Actions
components/   Componentes de interface
dados/        CatÃ¡logo inicial de vagas e empresas em JSON
lib/          Tipos, acesso aos dados, Prisma e validaÃ§Ãµes
prisma/       Schema SQLite e migrations
```

O schema Prisma reÃºne os modelos compartilhados de vaga, empresa e candidatura. As migrations devem ser mantidas versionadas e integradas com as alteraÃ§Ãµes de todas as frentes.

## ReferÃªncias do curso

- [IntroduÃ§Ã£o ao Next.js â€” aulas e materiais](https://aulas.umlequedetecnologia.com.br/cursos/introducao-nextjs)
- [Briefing e rubrica do projeto](https://cdn.aulas.umlequedetecnologia.com.br/public/introducao-nextjs/projeto/brief.html)
- [Projeto de referÃªncia do curso](https://github.com/Um-Leque-de-Tecnologia/lequedevagas-web)

## O design do projeto

As cores usam tokens funcionais em `app/globals.css`, para manter contraste nos temas claro e escuro.

| Token | Uso | Claro | Escuro |
| --- | --- | --- | --- |
| `fundo` | Fundo da página | `#ffffff` | `#09090b` |
| `superficie` | Campos e esqueletos | `#f4f4f5` | `#18181b` |
| `borda` | Separadores | `#e4e4e7` | `#27272a` |
| `borda-campo` | Borda de campos | `#71717a` | `#71717a` |
| `principal` | Texto principal | `#18181b` | `#fafafa` |
| `suave` | Texto secundário | `#52525b` | `#a1a1aa` |
| `sucesso` / `sucesso-fundo` | Estado positivo | `#166534` / `#dcfce7` | `#bbf7d0` / `#14532d` |
| `erro` | Erros e ações destrutivas | `#be123c` | `#fda4af` |
| `foco` | Indicador de foco | `#6d28d9` | `#a78bfa` |

## Decisões da frente 4

- Documentação interativa: [API do Leque de Vagas](https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/docs).
- Busca, área e oportunidade para iniciantes ficam nos parâmetros `busca`, `area` e `iniciante` da URL, para que um link preserve os filtros.
- O catálogo lê as contagens agregadas de `GET /numeros`; a etiqueta de cache é `vagas`.
- Arquivar usa `PATCH` e fica no painel da empresa. A ação busca a vaga e confere a autoria antes de gravar.
- Desistir usa `DELETE /candidaturas/{id}` e confere a pessoa dona da candidatura antes de gravar.
- O nome da equipe para a API é `front-end-next`, baseado no repositório `Front-End-Next`.

## O que falta integrar

A listagem e o painel das empresas ainda leem dados locais e Prisma. O mural, o painel da empresa e o painel de candidaturas precisam migrar suas consultas para a API nas frentes 1, 2 e 3 para que os filtros, números, arquivamento e desistência usem uma única fonte.

O painel desta cópia importa módulos de sessão e ações da aula 7 que não estão presentes na referência `main` consultada. A ação de desistir fica pronta na frente 4, mas precisa desses módulos da frente 3 para funcionar no painel.
