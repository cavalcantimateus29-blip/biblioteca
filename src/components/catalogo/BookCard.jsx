import { useState } from "react"
import { registrarAtividade } from "../../lib/atividade"
import { genreColors } from "../../data/books"
import { Button } from "../ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../ui/card"

// Consulta simulada (RF7): Promise + setTimeout, com estado de
// carregamento e resultado. A ordem de execução é explicada no README.
function consultarDisponibilidade(book) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(book.available), 900)
  })
}

export default function BookCard({ book, emprestado, onEmprestar }) {
  // Destructuring na leitura dos dados (RF1).
  const { title, author, genre, pages, available } = book
  const [consulta, setConsulta] = useState("idle") // idle | consultando | disponivel | indisponivel

  async function handleConsultar() {
    setConsulta("consultando")
    const disponivel = await consultarDisponibilidade(book)
    setConsulta(disponivel ? "disponivel" : "indisponivel")
    registrarAtividade(
      `Consulta de disponibilidade: "${title}" — ${disponivel ? "disponível" : "indisponível"}`
    )
  }

  const corCapa = genreColors[genre] || "from-slate-500 to-slate-800"

  return (
    <Card className="group flex flex-col overflow-hidden transition-shadow hover:shadow-lg">
      {/* Capa placeholder tipográfica: gradiente por gênero, título e
          autor como numa capa de livro, sem desenhar a capa real —
          o enunciado pede para não desenhar capas de livros. */}
      <div
        className={`relative flex h-44 flex-col items-center justify-between overflow-hidden bg-gradient-to-br px-6 py-4 text-center text-white ${corCapa}`}
        aria-hidden="true"
      >
        {/* Lombada do livro, na esquerda */}
        <span className="absolute inset-y-0 left-0 w-2 bg-black/25" />
        <span className="absolute inset-y-0 left-2 w-px bg-white/30" />
        {/* Inicial grande ao fundo, como marca d'água */}
        <span className="absolute -right-2 -bottom-6 font-serif text-8xl font-bold text-white/10 select-none">
          {title.charAt(0)}
        </span>
        <span className="text-[11px] font-semibold tracking-[0.2em] uppercase opacity-80">
          {genre}
        </span>
        <span className="font-serif text-xl leading-snug font-bold drop-shadow-sm">
          {title}
        </span>
        <span className="text-xs font-medium tracking-wide uppercase opacity-90">
          {author}
        </span>
      </div>

      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {author} · {genre} · {pages} páginas
        </p>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-2">
        <p className="text-sm font-medium">
          {available ? "Disponível para empréstimo" : "Indisponível no momento"}
        </p>

        {consulta === "consultando" && (
          <p className="text-sm text-slate-500" role="status">Consultando...</p>
        )}
        {consulta === "disponivel" && (
          <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400" role="status">
            Disponível para empréstimo
          </p>
        )}
        {consulta === "indisponivel" && (
          <p className="text-sm font-medium text-rose-700 dark:text-rose-400" role="status">
            Indisponível no momento
          </p>
        )}
      </CardContent>

      <CardFooter className="flex flex-col gap-2">
        <Button
          type="button"
          className="w-full"
          disabled={!available || emprestado}
          onClick={() => onEmprestar(book)}
        >
          {emprestado ? "Emprestado" : "Emprestar"}
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-full"
          disabled={consulta === "consultando"}
          onClick={handleConsultar}
        >
          Consultar disponibilidade
        </Button>
      </CardFooter>
    </Card>
  )
}
