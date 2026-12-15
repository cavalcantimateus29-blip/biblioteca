import { BookOpen, Moon, Sun } from "lucide-react"
import { Button } from "../ui/button"

// Header: nome da biblioteca, contador de empréstimos e botão de tema.
// O contador é derivado da lista de empréstimos (não existe um segundo estado
// contando itens) e é exibido com template string: "Empréstimos (n)".
export default function Header({ emprestimosCount, temaEscuro, onToggleTema }) {
  return (
    <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
        <div className="flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
          <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100 sm:text-2xl">
            Biblioteca Aurora
          </h1>
          {/* Texto de apoio some em telas pequenas (hidden sm:inline). */}
          <span className="hidden text-sm text-slate-500 sm:inline dark:text-slate-400">
            Catálogo digital da PTAC2
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200">
            {`Empréstimos (${emprestimosCount})`}
          </span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onToggleTema}
            aria-label={temaEscuro ? "Mudar para tema claro" : "Mudar para tema escuro"}
          >
            {temaEscuro ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            <span className="hidden sm:inline">{temaEscuro ? "Claro" : "Escuro"}</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
