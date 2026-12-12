# UserHub

## Título

# UserHub — Plataforma de Busca de Usuários


## Descrição

O UserHub é uma aplicação web desenvolvida para busca e visualização de perfis de usuários.

A aplicação permite consultar uma lista de usuários, realizar pesquisas por nome e acessar páginas com informações detalhadas de cada perfil.

O principal objetivo do projeto foi aprofundar os conhecimentos em desenvolvimento frontend, com foco especial na implementação do Mock Service Worker (MSW) e na criação de testes automatizados utilizando Vitest e React Testing Library.

O projeto também proporcionou a prática de organização de código, criação de custom hooks, consumo de serviços e gerenciamento de dados assíncronos.

## Funcionalidades

- Listagem de usuários.
- Busca de usuários pelo nome.
- Visualização de perfis individuais.
- Exibição de informações como nome, username, e-mail, cargo e especialidade.
- Exibição da quantidade de projetos de cada usuário.
- Navegação entre páginas utilizando React Router.

## Stack Tecnológica

### Desenvolvimento

| Tecnologia         | Utilização                                         |
| ------------------ | -------------------------------------------------- |
| React 19           | Construção da interface.                           |
| TypeScript         | Tipagem estática e organização do código.          |
| Vite               | Ambiente de desenvolvimento e ferramenta de build. |
| Tailwind CSS 4     | Estilização da aplicação.                          |
| React Router DOM 7 | Gerenciamento das rotas e navegação.               |
| React Icons        | Biblioteca de ícones.                              |
| Lucide React       | Biblioteca de ícones.                              |

### Testes e simulação de API

| Tecnologia                 | Utilização                                           |
| -------------------------- | ---------------------------------------------------- |
| Vitest 5                   | Execução dos testes automatizados.                   |
| React Testing Library      | Renderização e verificação de componentes e hooks.   |
| Testing Library Jest DOM   | Matchers adicionais para verificar elementos do DOM. |
| Testing Library User Event | Simulação de interações do usuário.                  |
| MSW 2                      | Interceptação e simulação de requisições HTTP.       |
| JSDOM                      | Simulação do ambiente DOM durante os testes.         |

## Decisões Técnicas

### Separação de responsabilidades

O projeto foi organizado separando componentes, hooks, serviços, tipos e dados simulados. Essa abordagem facilita a manutenção e evita concentrar diferentes responsabilidades em um único arquivo.

### Custom Hooks

Foram desenvolvidos hooks personalizados para centralizar a lógica relacionada à obtenção e à consulta de usuários, mantendo os componentes mais focados na apresentação dos dados.

### Serviços

A comunicação HTTP foi isolada em serviços próprios, separando a lógica de requisição da interface.

### Mock Service Worker (MSW)

O MSW foi uma das principais tecnologias exploradas no projeto.

Foi utilizado para interceptar requisições HTTP e fornecer respostas simuladas, permitindo trabalhar com fluxos de dados semelhantes aos de uma API real, sem depender de um backend externo.

Foram implementados handlers para:

- Buscar a lista de usuários.
- Buscar um usuário específico pelo identificador.
- Simular respostas de erro HTTP.

O MSW também foi configurado para funcionar no ambiente de desenvolvimento e no ambiente de testes.

### Testes automatizados

Os testes foram desenvolvidos com Vitest e React Testing Library.

Foram utilizados diferentes recursos para verificar o comportamento da aplicação:

- `render`: renderização de componentes React.
- `renderHook`: execução e verificação de custom hooks.
- `screen`: localização de elementos na interface.
- `userEvent`: simulação de interações do usuário.
- `waitFor` e `findBy`: verificação de comportamentos assíncronos.
- `expect`: criação de verificações e expectativas.

Os testes contemplam serviços, hooks, componentes e páginas, incluindo cenários de sucesso, tratamento de erros e interação com a interface.

## Arquitetura

O projeto utiliza uma organização baseada na separação de responsabilidades.

O fluxo de dados da busca de usuários funciona da seguinte maneira:

1. A página solicita os dados por meio de um custom hook.
2. O hook chama o serviço responsável pela requisição.
3. O serviço realiza a chamada HTTP.
4. O MSW intercepta a requisição e retorna os dados simulados.
5. O hook recebe os dados e atualiza o estado.
6. A página distribui os dados para os componentes por meio de propriedades.
7. Os componentes renderizam as informações recebidas.

Essa estrutura permite separar a obtenção dos dados da apresentação da interface.

## Estrutura de Pastas

```text
UserHub/
├── public/
│   ├── img/
│   └── mockServiceWorker.js
│
├── src/
│   ├── app/
│   │   ├── buscaDeUsuarios/
│   │   │   └── page.tsx
│   │   └── detalheDoUsuario/
│   │       └── page.tsx
│   │
│   ├── assets/
│   │
│   ├── components/
│   │   ├── BuscarUsuario/
│   │   │   ├── CardUsuario.tsx
│   │   │   ├── Filtro.tsx
│   │   │   ├── index.ts
│   │   │   └── Titulo.tsx
│   │   ├── DetalheUsuarios/
│   │   └── Header.tsx
│   │
│   ├── hooks/
│   │   ├── useClick.ts
│   │   ├── useUsuarioPorId.ts
│   │   └── useUsuarios.ts
│   │
│   ├── mocks/
│   │   ├── handlers/
│   │   │   ├── buscarUsuarioPorIdHandlers.ts
│   │   │   ├── useError.ts
│   │   │   └── userHandlers.ts
│   │   ├── browser.ts
│   │   └── handlers.ts
│   │
│   ├── services/
│   │   ├── buscarUsuarioPorId.ts
│   │   └── userService.ts
│   │
│   ├── test/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── server.ts
│   │   └── setup.ts
│   │
│   ├── types/
│   │   ├── BuscarUsuarioPorId.ts
│   │   └── Usuario.ts
│   │
│   ├── utils/
│   │   └── calculoEngajamento.ts
│   │
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
│
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Como executar

### Antes de executar o projeto, é necessário ter instalado:

Node.js — ambiente de execução JavaScript.
npm — gerenciador de pacotes utilizado para instalar as dependências do projeto (instalado junto com o Node.js).

### Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
```

### Acessar a pasta

```bash
cd UserHub
```

### Instalar as dependências

```bash
npm install
```

### Executar a aplicação

```bash
npm run dev
```

### Executar os testes

Para executar todos os testes uma única vez:

```bash
npm run test:run
```

Para executar em modo de observação:

```bash
npm run test
```

### Gerar a versão de produção

```bash
npm run build
```

## API utilizada

O projeto utiliza o Mock Service Worker (MSW) para simular uma API REST.

Os handlers foram configurados para interceptar as seguintes requisições:

| Método | Endpoint     | Descrição                                  |
| ------ | ------------ | ------------------------------------------ |
| GET    | `/users`     | Retorna a lista de usuários.               |
| GET    | `/users/:id` | Retorna os dados de um usuário específico. |

Também foi implementado um handler para simular respostas de erro HTTP, permitindo testar o comportamento dos serviços diante de falhas nas requisições.

Os dados são definidos localmente nos handlers do MSW. Portanto, o projeto não depende de uma API externa para executar os fluxos simulados.

## Desafios encontrados

Durante o desenvolvimento, os principais desafios estiveram relacionados à implementação e à integração das ferramentas de simulação de API e testes automatizados.

Entre eles:

- Configuração inicial do Vitest com Vite e JSDOM.
- Configuração do MSW para o ambiente de desenvolvimento e testes.
- Organização dos handlers para diferentes endpoints.
- Interceptação de requisições HTTP e simulação de respostas de sucesso e erro.
- Integração entre MSW, serviços e custom hooks.
- Testes de hooks que dependem de contextos externos, como React Router.
- Utilização do React Testing Library para verificar elementos renderizados.
- Testes de operações assíncronas e interações do usuário.


