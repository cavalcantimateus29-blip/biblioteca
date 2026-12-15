import { useEffect, useMemo, useState } from "react"
import { books, genres } from "./data/books"
import { emit } from "./lib/eventBus"
import Header from "./components/Header"
import FilterBar from "./components/FilterBar"
import BookGrid from "./components/BookGrid"
import LoanPanel from "./components/LoanPanel"
import ReservationForm from "./components/ReservationForm"
import ActivityPanel from "./components/ActivityPanel"
import Footer from "./components/Footer"

// App: estado mínimo, sem redundância. O total de empréstimos é derivado
// de `emprestimos` (não existe um segundo estado contando itens) e o
// gênero ativo vive aqui e desce por props (lifting state up, RF3).
export default function App() {
  const [generoAtivo, setGeneroAtivo] = useState("Todos")
  const [emprestimos, setEmprestimos] = useState([])
  const [temaEscuro, setTemaEscuro] = useState(false)

  // A classe dark é adicionada/removida no elemento raiz da aplicação
  // (<html>) e o <div> raiz também recebe a classe, para o Tailwind v4
  // aplicar as variantes dark: em fundo, texto e destaques (RF6).
  useEffect(() => {
    document.documentElement.classList.toggle("dark", temaEscuro)
  }, [temaEscuro])

  const livrosFiltrados = useMemo(
    () =>
      generoAtivo === "Todos"
        ? books
        : books.filter((book) => book.genre === generoAtivo),
    [generoAtivo]
  )

  function selecionarGenero(genero) {
    setGeneroAtivo(genero)
    emit("atividade", {
      text: `Filtro aplicado: ${genero}`,
      time: new Date().toLocaleTimeString("pt-BR"),
    })
  }

  function emprestar(book) {
    if (!book.available) return
    // Atualização imutável e funcional: nunca push/splice no estado.
    // Um livro aparece no máximo uma vez no painel.
    setEmprestimos((anteriores) => {
      if (anteriores.some((item) => item.id === book.id)) return anteriores
      return [...anteriores, book]
    })
    emit("atividade", {
      text: `Livro emprestado: "${book.title}"`,
      time: new Date().toLocaleTimeString("pt-BR"),
    })
  }

  function devolver(bookId) {
    const livro = emprestimos.find((item) => item.id === bookId)
    setEmprestimos((anteriores) => anteriores.filter((item) => item.id !== bookId))
    if (livro) {
      emit("atividade", {
        text: `Livro devolvido: "${livro.title}"`,
        time: new Date().toLocaleTimeString("pt-BR"),
      })
    }
  }

  return (
    <div className={temaEscuro ? "dark" : ""}>
      <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <Header
          emprestimosCount={emprestimos.length}
          temaEscuro={temaEscuro}
          onToggleTema={() => setTemaEscuro((atual) => !atual)}
        />

        <main className="mx-auto max-w-6xl space-y-8 px-4 py-8">
          <section id="catalogo" className="space-y-4">
            <h2 className="text-2xl font-bold">Catálogo</h2>
            <p className="text-slate-600 dark:text-slate-400">
              {livrosFiltrados.length} {livrosFiltrados.length === 1 ? "livro" : "livros"} no catálogo
              {generoAtivo !== "Todos" ? ` — gênero ${generoAtivo}` : ""}.
            </p>
            <FilterBar genres={genres} generoAtivo={generoAtivo} onSelectGenero={selecionarGenero} />
            <BookGrid books={livrosFiltrados} emprestimos={emprestimos} onEmprestar={emprestar} />
          </section>

          <section id="emprestimos" className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <LoanPanel emprestimos={emprestimos} onDevolver={devolver} />
            <ReservationForm />
          </section>

          <section id="atividade">
            <ActivityPanel />
          </section>
        </main>

        <Footer />
      </div>
    </div>
  )
}
