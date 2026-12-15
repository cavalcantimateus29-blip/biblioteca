import { Button } from "../ui/button"

// FilterBar: botões de gênero. O estado do gênero ativo não vive aqui:
// ele é elevado para o App (lifting state up) e chega por props.
export default function FilterBar({ genres, generoAtivo, onSelectGenero }) {
  const todosGeneros = ["Todos", ...genres]

  return (
    <nav aria-label="Filtrar por gênero" className="flex flex-wrap gap-2">
      {todosGeneros.map((genero) => (
        <Button
          key={genero}
          type="button"
          variant={generoAtivo === genero ? "default" : "outline"}
          size="sm"
          aria-pressed={generoAtivo === genero}
          onClick={() => onSelectGenero(genero)}
        >
          {genero}
        </Button>
      ))}
    </nav>
  )
}
