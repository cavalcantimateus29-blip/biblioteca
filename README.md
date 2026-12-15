# Biblioteca Aurora — Biblioteca Digital

Trabalho 02 — Biblioteca Digital, da disciplina PTAC2 — Programação e
Tecnologias para Aplicações Cliente 2 (IFMS, semestre 2026/02).
Professor: André L. Violin.

A **Biblioteca Aurora** é um catálogo digital de biblioteca construído do
zero com React + Vite + Tailwind CSS v4 + shadcn/ui, com o conteúdo das
Aulas 01 a 08. Não é uma loja: não há preço nem carrinho de compras.
O que ela faz:

- catálogo com 12 livros e 6 gêneros, com filtro por gênero que funciona;
- empréstimos com contador no Header e devolução;
- reserva de livro por e-mail, com validação;
- consulta de disponibilidade simulada, com estado de carregamento;
- painel de atividade recente, alimentado por um event bus (Observer);
- tema claro e escuro.

## Como rodar

Pré-requisitos: Node.js 20+ e npm.

```bash
npm install
npm run dev
```

Depois abra http://localhost:5173 no navegador.

Para conferir o build de produção:

```bash
npm run build
```

O build precisa terminar sem erro — é a prova de que o projeto está
completo e com as dependências declaradas corretamente.

## Estrutura do projeto

O código é organizado por responsabilidade, para localizar cada coisa
na hora da manutenção: dados em `data/`, regras em `hooks/` e `lib/`, e
cada pedaço da tela na pasta da sua área em `components/`. O `App.jsx`
só monta a tela, ligando os hooks aos componentes por props.

```text
src/
  main.jsx                  # ponto de entrada, importa ./index.css
  App.jsx                   # só monta a tela: hooks + componentes
  index.css                 # @import "tailwindcss" + variante dark: (estratégia class)
  data/
    books.js                # catálogo separado da interface (RF1)
  hooks/
    useFiltroGenero.js      # gênero ativo + lista filtrada (RF3)
    useEmprestimos.js       # emprestar e devolver (RF4)
    useTemaEscuro.js        # tema claro/escuro (RF6)
  lib/
    eventBus.js             # event bus no padrão Observer (RF8)
    atividade.js            # registrarAtividade: monta o evento "atividade"
    utils.js                # cn() — junta classes do Tailwind
  components/
    layout/
      Header.jsx            # nome, contador de empréstimos, botão de tema
      Footer.jsx            # horário de funcionamento e links
    catalogo/
      FilterBar.jsx         # botões de gênero
      BookGrid.jsx          # grade responsiva de livros
      BookCard.jsx          # capa, dados, Emprestar e Consultar disponibilidade
    emprestimos/
      LoanPanel.jsx         # empréstimos ativos, com Devolver
      ReservationForm.jsx   # reserva por e-mail, com validação
    atividade/
      ActivityPanel.jsx     # últimas ações, via event bus
    ui/
      button.jsx            # Button do shadcn/ui
      input.jsx             # Input do shadcn/ui
      card.jsx              # Card do shadcn/ui
```

## Requisitos funcionais (RF1–RF8)

| Requisito | Como foi atendido |
| --- | --- |
| RF1 — estrutura e dados separados | Componentes em arquivos próprios em `src/components/`; catálogo em `src/data/books.js` com `export const books` e `export const genres`; cada livro tem `id`, `title`, `author`, `genre`, `pages` e `available`; leitura com destructuring (`const { title, author } = book`). |
| RF2 — layout responsivo | Grade mobile-first `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`: a base sem prefixo é o celular, com 1 coluna; 2 colunas só a partir de `sm:` e 3 só a partir de `lg:`. A seção de empréstimos também declara a base `grid-cols-1 md:grid-cols-2`. Header mantém nome e contador no celular (`hidden sm:inline` no texto de apoio); Footer `flex-col sm:flex-row`; `hover:` no card e `focus:` visível no botão e no campo. |
| RF3 — filtro por gênero | Livros renderizados com `.map()` e `key={book.id}`; o gênero ativo vive no hook `useFiltroGenero`, chamado pelo `App`, e desce por props para `FilterBar` e `BookGrid` (lifting state up); "Todos" devolve o catálogo completo; botão ativo com `aria-pressed="true"`. |
| RF4 — empréstimos com contador | Botão "Emprestar" adiciona o livro ao painel, no máximo uma vez (depois mostra "Emprestado"); livro com `available: false` fica com o botão desabilitado; o Header mostra `Empréstimos (n)` com template string, total derivado de `emprestimos`; atualização imutável com spread e atualização funcional; botão "Devolver" remove a entrada. |
| RF5 — reserva por e-mail | Input controlado (`value` do estado, `onChange` atualiza); envio no `onSubmit` do `<form>` com `event.preventDefault()`; campo vazio (só espaços, `.trim()`) não envia e mostra "Digite seu e-mail para continuar."; e-mail precisa de `@` e de ponto depois do `@`; envio aceito confirma na tela e registra a ação no painel de atividade. |
| RF6 — dark mode e shadcn/ui | Botão alterna o tema; a classe `dark` é colocada no elemento raiz (`<html>` e no `<div>` raiz) e as classes `dark:` mudam fundo, texto e destaques; Tailwind v4 via plugin do Vite, com a estratégia `class` declarada no CSS (`@custom-variant dark`); `Button`, `Input` e `Card` do shadcn/ui usados de verdade na aplicação. |
| RF7 — consulta de disponibilidade | Cada livro tem "Consultar disponibilidade", que simula uma requisição com `Promise` + `setTimeout` (900 ms), mostra "Consultando..." e depois "Disponível para empréstimo" ou "Indisponível no momento". A resposta da pergunta do enunciado está na seção abaixo. |
| RF8 — painel de atividade | Painel "Atividade recente" mostra no máximo as 5 últimas ações e começa vazio; a comunicação não usa props: quem dispara a ação publica um evento no event bus e o painel se inscreve para recebê-lo; a inscrição é feita dentro de um `useEffect` e o cleanup remove a inscrição ao desmontar. Cada evento recebe um `id` estável no `emit` do event bus, e a lista usa `key={atividade.id}` — nunca índice nem horário. |

## Resposta do RF7 — o que aparece primeiro no console?

Pergunta do enunciado: o que aparece primeiro no console, o
`console.log('sincrono')`, o `console.log('microtask')` (dentro de um
`Promise.then`) ou o `console.log('macrotask')` (dentro de um
`setTimeout`)? Por quê?

**Resposta: primeiro aparece `sincrono`, depois `microtask` e por
último `macrotask`.**

Por quê: o `console.log('sincrono')` roda direto na **call stack**,
junto com o código síncrono — ele nem entra em fila, executa na hora.
Quando a call stack esvazia, o JavaScript esvazia primeiro a fila de
**microtasks**: o callback do `Promise.then` é uma microtask, então o
`console.log('microtask')` roda antes de qualquer macrotask.
Só depois disso o event loop pega a próxima **macrotask** da callback
queue — o callback do `setTimeout` é uma macrotask, então o
`console.log('macrotask')` aparece por último, mesmo que o atraso do
`setTimeout` seja 0 ms. Em resumo: código síncrono primeiro,
microtasks em seguida, macrotasks por último.

Na aplicação, a consulta de disponibilidade usa exatamente isso:
`consultarDisponibilidade` devolve uma `Promise` que resolve dentro
de um `setTimeout` de 900 ms, e o `await` espera a Promise resolver
antes de mostrar o resultado.

## Padrão Observer — diagrama

O painel de atividade não recebe as ações por props. Quem dispara uma
ação publica um evento; quem se interessa se inscreve para recebê-lo.

```mermaid
flowchart LR
    A[hooks / BookCard / ReservationForm] -- registrarAtividade(text) --> B[eventBus.js]
    B -- subscribe("atividade", callback) --> C[ActivityPanel]
    C -- unsubscribe no cleanup do useEffect --> B
```

| Papel | Quem | O que faz |
| --- | --- | --- |
| Publicador (Subject) | hooks, `BookCard`, `ReservationForm` | chama `registrarAtividade(...)` quando algo acontece |
| Event bus | `src/lib/eventBus.js` | guarda os ouvintes; `subscribe` devolve a função de cancelamento, `emit` avisa todos |
| Observador (Observer) | `ActivityPanel` | se inscreve em `useEffect`, recebe as ações e mostra as 5 últimas; o cleanup chama `unsubscribe` |

## Decisões técnicas

- **React 18 + Vite**, com componentes funcionais e hooks; sem class
  components e sem TypeScript, no nível técnico integrado do trabalho.
- **ES Modules** (`import` / `export`) em todo o projeto, sem `require`.
- **Tailwind CSS v4** pelo plugin do Vite (`@tailwindcss/vite` no
  `vite.config.js` e `@import "tailwindcss"` no CSS principal); o
  layout é todo Tailwind, sem CSS escrito à mão para layout.
- **shadcn/ui**: os componentes `Button`, `Input` e `Card` seguem o
  padrão do shadcn/ui (com `cva`, `clsx`, `tailwind-merge` e
  `@radix-ui/react-slot`). A CLI do shadcn é interativa, então os
  componentes foram criados no mesmo padrão em `src/components/ui/`
  e são usados de verdade na aplicação — `Input` no formulário de
  reserva, `Button` nas ações e `Card` no card do livro e nos painéis.
- **Estado mínimo e sem redundância**: o total de empréstimos é
  derivado de `emprestimos`; o gênero ativo vive só no hook `useFiltroGenero`.
- **Sem persistência**: os empréstimos se perdem ao recarregar a
  página, como prevê o enunciado (localStorage é conteúdo da Aula 13
  e não era obrigatório).
- **Capas**: placeholders tipográficos — gradiente por gênero, com
  gênero, título e autor compostos como numa capa, lombada à esquerda
  e inicial ao fundo. Não foram desenhadas as capas reais dos livros,
  como pede o enunciado.
- **Código em inglês**, com comentários em português nos pontos que
  merecem explicação e JSDoc nas funções utilitárias.
- **Interface própria**: a biblioteca não reproduz o layout nem o
  código da landing page ALPINE do tutorial da Aula 08, que foi usada
  só como referência de sintaxe do Tailwind.

## Capturas de tela

Capturas do app rodando (Biblioteca Aurora, 12 livros, 6 gêneros):

### Desktop

![Biblioteca Aurora no desktop](screenshots/desktop.png)

### Celular

![Biblioteca Aurora no celular](screenshots/celular.png)

### Tema escuro

![Biblioteca Aurora no tema escuro](screenshots/tema-escuro.png)

## Commits

Histórico com 8 commits de desenvolvimento, além do commit inicial
do repositório, e os commits de correção da recuperação:

1. `feat: base Vite + React + Tailwind v4`
2. `feat: catálogo de livros e event bus`
3. `feat: Header, Footer e grade responsiva`
4. `feat: filtro por gênero com estado elevado`
5. `feat: empréstimos com contador e devolução`
6. `feat: reserva por e-mail com validação`
7. `feat: dark mode e componentes shadcn/ui`
8. `feat: consulta de disponibilidade, painel de atividade e README completo`
9. `fix: grid mobile-first e key estável no painel de atividade`
10. `docs: README com correções da recuperação e capturas de tela`
11. `docs: imagens das capturas de tela`
12. `refactor: organiza o código por responsabilidade`

## Correções da recuperação

A partir do feedback da avaliação ("Grid base grid-cols-2 - revise o
mobile-first. No painel, key hibrida com time - prefira id estavel"):

- **Mobile-first (RF2):** a grade de livros declara a base do celular
  como `grid-cols-1` e só aumenta depois — `sm:grid-cols-2` e
  `lg:grid-cols-3`. A seção de empréstimos também declara a base
  `grid-cols-1` antes de `md:grid-cols-2`. Nenhuma grade começa com
  2 colunas no celular.
- **Key estável (RF8):** o painel de atividade não usa mais
  ``key={`${atividade.time}-${index}`}``. Cada evento publicado ganha
  um `id` único e estável no `emit` de `src/lib/eventBus.js`
  (`atividade-1`, `atividade-2`, ...) e a lista usa
  `key={atividade.id}`.
- **Capturas de tela:** as imagens de desktop, celular e tema escuro
  foram incluídas neste README, na seção "Capturas de tela" acima.
- **Organização para manutenção:** o código foi reorganizado por
  responsabilidade. Os componentes foram agrupados por área
  (`layout/`, `catalogo/`, `emprestimos/`, `atividade/`), as regras de
  filtro, empréstimos e tema saíram do `App.jsx` para hooks próprios
  (`src/hooks/`), o registro de atividade virou uma função única
  (`registrarAtividade`, em `src/lib/atividade.js`) e o `App.jsx`
  passou a só montar a tela. Assim, para mudar um pedaço, abre-se a
  pasta da área dele; para mudar uma regra, abre-se o hook dela.

## Entrega

Entrega exclusivamente via GitHub, com o link deste repositório
enviado pela plataforma da disciplina (Moodle/AVE). O link precisa
apontar para a branch padrão (`main`) com o trabalho completo.
