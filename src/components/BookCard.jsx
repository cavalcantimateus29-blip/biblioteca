import { useState } from "react"
import { emit } from "../lib/eventBus"
import { genreColors } from "../data/books"
import { Button } from "./ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card"

// Consulta simulada (RF7): Promise + setTimeout, com estado de
// carregamento e resultado. A ordem de execução é explicada no README.
function consultarDisponibilidade(book) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(book.available), 900)
  })
}

export default function BookCard({ book, emprestado, onEmprestar }) {
  // Destructuring na leitura dos dados (RF1).
  const { id, title, author, genre, pages, available } = book
  const [consulta, setConsulta] = useState("idle") // idle | consultando | disponivel | indisponivel

  async function handleConsultar() {
    setConsulta("consultando")
    const disponivel = await consultarDisponibilidade(book)
    setConsulta(disponivel ? "disponivel" : "indisponivel")
    emit("atividade", {
      text: `Consulta de disponibilidade: "${title}" — ${disponivel ? "disponível" : "indisponível"}`,
      time: new Date().toLocaleTimeString("pt-BR"),
    })
  }

  const corCapa = genreColors[genre] || "bg-slate-600"

  return (
    <Card className="group flex flex-col overflow-hidden transition-shadow hover:shadow-lg">
      {/* Capa placeholder neutra: inicial do título, cor por gênero.
          O enunciado pede para não desenhar capas de livros. */}
      <div className={`flex h-36 items-center justify-center ${corCapa} transition-transform group-hover:scale-105`}>
        <span className="text-5xl font-bold text-white" aria-hidden="true">
          {title.charAt(0)}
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
