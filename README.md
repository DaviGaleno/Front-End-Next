# Leque de Vagas

Aplicação web de vagas de tecnologia para pessoas que estão migrando de carreira. O objetivo é ajudar a encontrar oportunidades de entrada com mais rapidez, usando busca, filtros por área e informações claras sobre senioridade, local de trabalho e aceitação de iniciantes.

Este é o projeto em equipe desenvolvido para o curso [Introdução ao Next.js](https://aulas.umlequedetecnologia.com.br/cursos/introducao-nextjs), a partir do briefing da professora. O produto tem quatro frentes de trabalho, com responsabilidades individuais e código integrado no mesmo repositório.

**Repositório da equipe:** [DaviGaleno/Front-End-Next](https://github.com/DaviGaleno/Front-End-Next)

## Equipe e frentes

| Integrante | Frente | Responsabilidade |
| --- | --- | --- |
| Cinthya Alves | 1 — Vaga | Dados, exibição, detalhes e publicação de vagas |
| Elyaquim | 2 — Empresa | Perfil da empresa, abas e edição de informações |
| João Victor | 3 — Pessoa e candidatura | Formulário e envio de candidaturas |
| Davi Galeno | 4 — Busca e números | Busca, filtros e contagens do catálogo |

As frentes são partes do mesmo produto: compartilham tipos, dados, rotas e banco de dados, e precisam funcionar juntas.

## Funcionalidades implementadas

- Catálogo com 12 vagas iniciais e cinco empresas, mantidos nos arquivos JSON em [`dados/`](./dados/).
- Listagem com busca por título ou empresa, filtro por área e contagens de vagas e oportunidades para iniciantes.
- Página de detalhes da vaga, descrição expansível e opção de copiar o link.
- Formulário para publicar uma vaga, com validação e gravação no banco.
- Perfil da empresa com informações, vagas relacionadas, abas e formulário para editar o perfil.
- Formulário de candidatura com validação de nome e e-mail e seleção de habilidades.
- Arquivamento de vagas por Server Action; vagas arquivadas deixam de aparecer no catálogo.
- Persistência local com SQLite e Prisma para vagas criadas, empresas editadas, candidaturas e arquivamento.
- Páginas institucionais e navegação pelo App Router.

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
- Zod para validação de formulários

## Executar localmente

Requisitos: Node.js 20 ou superior e npm.

1. Clone o repositório e instale as dependências:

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

   O exemplo configura o SQLite local com `DATABASE_URL="file:./dev.db"`. Não envie o `.env` para o Git.

3. Aplique as migrations e inicie o servidor:

   ```bash
   npm run db:migrate
   npm run dev
   ```

4. Abra <http://localhost:3000>.

O comando `npm run dev` também aplica as migrations pendentes antes de iniciar o Next.js.

## Comandos úteis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Aplica migrations pendentes e inicia o modo de desenvolvimento |
| `npm run db:migrate` | Cria/aplica migrations durante o desenvolvimento |
| `npm run build` | Aplica migrations pendentes e gera o build de produção |
| `npm run start` | Inicia o servidor de produção após o build |

## Rotas principais

| Rota | Conteúdo |
| --- | --- |
| `/` | Página inicial |
| `/vagas` | Catálogo, busca, filtro, contagens e arquivamento |
| `/vagas/[id]` | Detalhes da vaga e formulário de candidatura |
| `/vagas/nova` | Publicação de vaga |
| `/empresas` | Lista de empresas |
| `/empresas/[slug]` | Perfil da empresa e suas vagas |
| `/empresas/[slug]/editar` | Edição do perfil da empresa |
| `/sobre`, `/termos`, `/privacidade` | Páginas institucionais |

## Organização do projeto

```text
app/          Rotas, layouts e Server Actions
components/   Componentes de interface
dados/        Catálogo inicial de vagas e empresas em JSON
lib/          Tipos, acesso aos dados, Prisma e validações
prisma/       Schema SQLite e migrations
```

O schema Prisma reúne os modelos compartilhados de vaga, empresa e candidatura. As migrations devem ser mantidas versionadas e integradas com as alterações de todas as frentes.

## Referências do curso

- [Introdução ao Next.js — aulas e materiais](https://aulas.umlequedetecnologia.com.br/cursos/introducao-nextjs)
- [Briefing e rubrica do projeto](https://cdn.aulas.umlequedetecnologia.com.br/public/introducao-nextjs/projeto/brief.html)
- [Projeto de referência do curso](https://github.com/Um-Leque-de-Tecnologia/lequedevagas-web)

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
