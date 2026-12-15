import { useMemo, useState } from "react"
import { registrarAtividade } from "../lib/atividade"

// useFiltroGenero: cuida só do filtro do catálogo.
// Guarda o gênero ativo, calcula a lista filtrada e registra a troca
// no painel de atividade. O App recebe tudo pronto e passa por props:
// generoAtivo e selecionarGenero para a FilterBar, livrosFiltrados
// para a BookGrid (lifting state up, RF3).
export function useFiltroGenero(books) {
  const [generoAtivo, setGeneroAtivo] = useState("Todos")

  const livrosFiltrados = useMemo(
    () =>
      generoAtivo === "Todos"
        ? books
        : books.filter((book) => book.genre === generoAtivo),
    [books, generoAtivo]
  )

  function selecionarGenero(genero) {
    setGeneroAtivo(genero)
    registrarAtividade(`Filtro aplicado: ${genero}`)
  }

  return { generoAtivo, livrosFiltrados, selecionarGenero }
}
