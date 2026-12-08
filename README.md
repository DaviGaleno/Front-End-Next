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

### SituaÃ§Ã£o e prÃ³ximos passos

O projeto estÃ¡ em desenvolvimento contÃ­nuo conforme o curso. O briefing descreve entregas progressivas; por isso, nem todos os itens previstos para as prÃ³ximas etapas estÃ£o implementados ainda.

Os próximos passos são finalizar a integração do catálogo com a API do curso, configurar o Tailwind 4 e os tokens do design system, concluir a adaptação das telas à API e preparar a publicação na Vercel.

**Importante:** a autenticação e o controle de permissões já foram integrados. O catálogo ainda usa fontes locais e Prisma em outras operações; a persistência não está pronta para uso em produção na Vercel.

## Tecnologias

- Next.js 16 com App Router
- React 19 e TypeScript
- CSS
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
