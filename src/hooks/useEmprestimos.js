import { useState } from "react"
import { registrarAtividade } from "../lib/atividade"

// useEmprestimos: cuida só da lista de livros emprestados.
// Emprestar e devolver moram aqui, com atualização imutável e
// funcional (nunca push/splice no estado) e no máximo uma cópia de
// cada livro. O contador do Header não é um estado separado: o App
// usa emprestimos.length.
export function useEmprestimos() {
  const [emprestimos, setEmprestimos] = useState([])

  function emprestar(book) {
    if (!book.available) return
    setEmprestimos((anteriores) => {
      if (anteriores.some((item) => item.id === book.id)) return anteriores
      return [...anteriores, book]
    })
    registrarAtividade(`Livro emprestado: "${book.title}"`)
  }

  function devolver(bookId) {
    const livro = emprestimos.find((item) => item.id === bookId)
    setEmprestimos((anteriores) =>
      anteriores.filter((item) => item.id !== bookId)
    )
    if (livro) {
      registrarAtividade(`Livro devolvido: "${livro.title}"`)
    }
  }

  return { emprestimos, emprestar, devolver }
}
