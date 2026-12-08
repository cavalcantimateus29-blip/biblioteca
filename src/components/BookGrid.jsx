import BookCard from "./BookCard"

// BookGrid: grade responsiva mobile-first (RF2) — 1 coluna no celular,
// 2 no tablet e 3 no desktop. O valor base (sem prefixo) vem antes dos
// prefixos sm: / md:, como pede o enunciado.
export default function BookGrid({ books, emprestimos, onEmprestar }) {
  if (books.length === 0) {
    return <p className="text-slate-500 dark:text-slate-400">Nenhum livro neste gênero.</p>
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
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
