import { useEffect, useState } from "react"
import { subscribe } from "../../lib/eventBus"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"

// ActivityPanel (RF8): mostra as últimas ações do usuário. A comunicação
// NÃO usa props: o painel se inscreve no event bus (Observer) dentro de
// um useEffect, e o cleanup remove a inscrição ao desmontar — nada de
// evento duplicado ao abrir e fechar o painel.
export default function ActivityPanel() {
  const [atividades, setAtividades] = useState([])

  useEffect(() => {
    const unsubscribe = subscribe("atividade", (payload) => {
      // Atualização funcional e imutável, mantendo no máximo 5 ações.
      setAtividades((anteriores) => [payload, ...anteriores].slice(0, 5))
    })
    return unsubscribe
  }, [])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Atividade recente</CardTitle>
      </CardHeader>
      <CardContent>
        {atividades.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Nenhuma atividade ainda. Empreste um livro, aplique um filtro ou envie uma reserva.
          </p>
        ) : (
          <ul className="space-y-2">
            {atividades.map((atividade) => (
              // Key com id estável do evento (atribuído no eventBus),
              // nunca índice nem horário, que podem se repetir.
              <li key={atividade.id} className="flex justify-between gap-3 text-sm">
                <span>{atividade.text}</span>
                <span className="shrink-0 text-slate-400">{atividade.time}</span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
