import { useState } from "react"
import { emit } from "../lib/eventBus"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"

// Validação simples de e-mail: precisa ter @ e um ponto depois do @.
function emailValido(email) {
  const at = email.indexOf("@")
  return at > 0 && email.indexOf(".", at) > at + 1
}

// ReservationForm (RF5): input controlado, onSubmit com preventDefault,
// campo vazio (só espaços) não envia, erro que some ao corrigir/enviar.
export default function ReservationForm() {
  const [email, setEmail] = useState("")
  const [erro, setErro] = useState("")
  const [sucesso, setSucesso] = useState("")

  function handleSubmit(event) {
    event.preventDefault()

    if (email.trim() === "") {
      setErro("Digite seu e-mail para continuar.")
      setSucesso("")
      return
    }
    if (!emailValido(email.trim())) {
      setErro("Digite um e-mail válido para continuar.")
      setSucesso("")
      return
    }

    setErro("")
    setSucesso(`Reserva registrada para ${email.trim()}. Você receberá a confirmação por e-mail.`)
    emit("atividade", {
      text: `Reserva enviada para ${email.trim()}`,
      time: new Date().toLocaleTimeString("pt-BR"),
    })
    setEmail("")
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Reservar um livro por e-mail</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3" noValidate>
          <label htmlFor="email-reserva" className="text-sm font-medium">
            Seu e-mail
          </label>
          <Input
            id="email-reserva"
            type="email"
            placeholder="voce@exemplo.com"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              // O erro some assim que o usuário começa a corrigir o valor.
              if (erro) setErro("")
              if (sucesso) setSucesso("")
            }}
          />
          {erro && (
            <p className="text-sm font-medium text-rose-700 dark:text-rose-400" role="alert">
              {erro}
            </p>
          )}
          {sucesso && (
            <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400" role="status">
              {sucesso}
            </p>
          )}
          <Button type="submit">Enviar reserva</Button>
        </form>
      </CardContent>
    </Card>
  )
}
