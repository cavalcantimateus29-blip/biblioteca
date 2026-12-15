import { books, genres } from "./data/books"
import { useFiltroGenero } from "./hooks/useFiltroGenero"
import { useEmprestimos } from "./hooks/useEmprestimos"
import { useTemaEscuro } from "./hooks/useTemaEscuro"
import Header from "./components/layout/Header"
import Footer from "./components/layout/Footer"
import FilterBar from "./components/catalogo/FilterBar"
import BookGrid from "./components/catalogo/BookGrid"
import LoanPanel from "./components/emprestimos/LoanPanel"
import ReservationForm from "./components/emprestimos/ReservationForm"
import ActivityPanel from "./components/atividade/ActivityPanel"

// App: só monta a tela. Nenhuma regra mora aqui dentro: o filtro fica
// em hooks/useFiltroGenero, os empréstimos em hooks/useEmprestimos e o
// tema em hooks/useTemaEscuro. O App pega o resultado dos hooks e passa
// por props para os componentes, que só mostram a tela e avisam pelos
// callbacks (lifting state up). Para mudar um pedaço da tela, abra a
// pasta dele em src/components/ (layout, catalogo, emprestimos,
// atividade); para mudar uma regra, abra o hook dela em src/hooks/.
export default function App() {
  const { generoAtivo, livrosFiltrados, selecionarGenero } =
    useFiltroGenero(books)
  const { emprestimos, emprestar, devolver } = useEmprestimos()
  const { temaEscuro, alternarTema } = useTemaEscuro()

  return (
    <div className={temaEscuro ? "dark" : ""}>
      <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <Header
          emprestimosCount={emprestimos.length}
          temaEscuro={temaEscuro}
          onToggleTema={alternarTema}
        />

        <main className="mx-auto max-w-6xl space-y-8 px-4 py-8">
          {/* Catálogo: filtro por gênero + grade de livros */}
          <section id="catalogo" className="space-y-4">
            <h2 className="text-2xl font-bold">Catálogo</h2>
            <p className="text-slate-600 dark:text-slate-400">
              {livrosFiltrados.length}{" "}
              {livrosFiltrados.length === 1 ? "livro" : "livros"} no catálogo
              {generoAtivo !== "Todos" ? ` — gênero ${generoAtivo}` : ""}.
            </p>
            <FilterBar
              genres={genres}
              generoAtivo={generoAtivo}
              onSelectGenero={selecionarGenero}
            />
            <BookGrid
              books={livrosFiltrados}
              emprestimos={emprestimos}
              onEmprestar={emprestar}
            />
          </section>

          {/* Empréstimos ativos + reserva por e-mail */}
          <section
            id="emprestimos"
            className="grid grid-cols-1 gap-4 md:grid-cols-2"
          >
            <LoanPanel emprestimos={emprestimos} onDevolver={devolver} />
            <ReservationForm />
          </section>

          {/* Atividade recente, via event bus (Observer) */}
          <section id="atividade">
            <ActivityPanel />
          </section>
        </main>

        <Footer />
      </div>
    </div>
  )
}
