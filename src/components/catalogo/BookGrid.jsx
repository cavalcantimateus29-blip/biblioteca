import BookCard from "./BookCard"

// BookGrid: grade responsiva mobile-first (RF2). A classe base, sem
// prefixo, é a do celular: grid-cols-1 (uma coluna). Só a partir de
// sm: viram 2 colunas e a partir de lg: viram 3. Nunca começar com
// grid-cols-2 na base, porque aí o celular já nasce apertado.
export default function BookGrid({ books, emprestimos, onEmprestar }) {
  if (books.length === 0) {
    return <p className="text-slate-500 dark:text-slate-400">Nenhum livro neste gênero.</p>
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          emprestado={emprestimos.some((item) => item.id === book.id)}
          onEmprestar={onEmprestar}
        />
      ))}
    </div>
  )
}
