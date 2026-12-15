import { Button } from "../ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"

// LoanPanel: empréstimos ativos, com botão "Devolver" por livro.
export default function LoanPanel({ emprestimos, onDevolver }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Empréstimos ativos</CardTitle>
      </CardHeader>
      <CardContent>
        {emprestimos.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Nenhum livro emprestado. Use o botão “Emprestar” em um livro disponível.
          </p>
        ) : (
          <ul className="space-y-3">
            {emprestimos.map((book) => (
              <li key={book.id} className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3 last:border-0 last:pb-0 dark:border-slate-800">
                <div>
                  <p className="font-medium">{book.title}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{book.author}</p>
                </div>
                <Button type="button" variant="outline" size="sm" onClick={() => onDevolver(book.id)}>
                  Devolver
                </Button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
