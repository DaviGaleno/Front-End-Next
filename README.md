# Leque de Vagas

O Leque de Vagas é um mural de oportunidades em tecnologia, pensado para quem está começando na área ou quer mudar de carreira. Este projeto foi desenvolvido em equipe durante o curso [Introdução ao Next.js](https://aulas.umlequedetecnologia.com.br/cursos/introducao-nextjs).

## Links

- Site publicado: <https://front-end-next-iota.vercel.app>
- Documentação da API: <https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/docs>
- Dados da equipe na API: <https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/equipe/front-end-next>

## Equipe e frentes

| Integrante | Frente |
| --- | --- |
| Cinthya Alves | Frente 1 — vagas |
| João Victor Dantas Patricio | Frente 2 — empresas |
| Elyaquim José do Nascimento Neves | Frente 3 — pessoas e candidaturas |
| Davi Galeno Rocha | Frente 4 — busca e números |

O nome da equipe usado na API é `front-end-next`. Como somos quatro integrantes, cada pessoa ficou responsável por uma frente.

## O que o site faz

- Mostra vagas abertas e permite buscar e filtrar por área, senioridade e vagas que aceitam iniciantes. Os filtros ficam na URL, então dá para compartilhar uma busca.
- Permite criar uma conta de candidata, entrar e sair. As contas criadas pelo formulário começam com o papel de candidata.
- Permite que uma pessoa candidata envie uma candidatura, consulte as próprias candidaturas no painel, desista delas e apague a própria conta após confirmar a ação.
- Permite que uma conta de empresa publique e edite vagas, arquive ou desarquive as próprias vagas e apague uma vaga com confirmação.
- Mostra as vagas da empresa no painel e permite editar o perfil da empresa.
- Tem páginas públicas de vagas, empresas e informações do projeto.

As contas de empresa usadas para conferir o site são as contas de exemplo da API. Consulte as credenciais atualizadas na documentação da API; elas não ficam salvas neste repositório.

## Como rodar localmente

É necessário ter Node.js 20.9 ou superior e npm.

1. Clone o repositório e entre na pasta do projeto.
2. Instale as dependências:

   ```bash
   npm ci
   ```

3. Crie um arquivo `.env.local` na raiz do projeto e adicione um `AUTH_SECRET` exclusivo. Para gerar um valor aleatório pelo terminal:

   ```bash
   node -e "console.log(require('node:crypto').randomBytes(32).toString('base64'))"
   ```

   O arquivo `.env.local` é ignorado pelo Git. Não publique o segredo nem o envie para o repositório.

4. Inicie o servidor local:

   ```bash
   npm run dev
   ```

5. Acesse <http://localhost:3000>.

Para conferir o código antes de publicar, use:

```bash
npm run lint
npm run build
```

## Dados, autenticação e validação

Os dados de vagas, empresas, pessoas e candidaturas vêm da API do Leque de Vagas, usando o endereço da equipe `front-end-next`. As chamadas à API ficam centralizadas em `lib/api.ts`; não usamos Prisma neste projeto.

A autenticação é feita com Auth.js e credenciais verificadas pela API. As alterações de dados são feitas por Server Actions e os formulários validam os dados com Zod. As permissões também são conferidas no servidor: por exemplo, uma conta de empresa só pode gerenciar as vagas que publicou, e uma candidata só pode desistir da própria candidatura.

## Decisões e aprendizados

Centralizamos as chamadas da API em um arquivo para não espalhar requisições pelas páginas. Também deixamos busca e filtros na URL, porque assim a pessoa consegue recarregar ou compartilhar os resultados. Nas ações de alteração, a validação e a checagem de permissão acontecem no servidor, não só na interface.

Na frente de candidaturas, a candidata consegue apagar a própria conta pelo painel, com confirmação. As regras também são verificadas no servidor: só uma candidata pode se candidatar a uma vaga aberta, e só a pessoa dona da candidatura pode desistir dela. O cadastro de empresas pelo site não faz parte do fluxo; para testar o perfil de empresa, usamos as contas de exemplo fornecidas pela API.

Durante o desenvolvimento, tivemos dificuldade para configurar o `AUTH_SECRET` na Vercel. Depois de ajustar a variável de ambiente, o site voltou a funcionar publicado. Também tivemos problemas quando juntamos as alterações de várias frentes e algumas partes do projeto pararam de funcionar. A equipe foi corrigindo esses problemas e integrando as mudanças para que as frentes funcionassem juntas.

## Publicação

O projeto está publicado na Vercel em <https://front-end-next-iota.vercel.app>. A branch de produção é `main`, para que os envios a essa branch atualizem o site.

Na Vercel, configure `AUTH_SECRET` nas variáveis de ambiente do projeto. Para rodar localmente, use o valor privado em `.env.local`; esse arquivo não deve ser enviado ao GitHub.
