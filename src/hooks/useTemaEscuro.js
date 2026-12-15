import { useEffect, useState } from "react"

// useTemaEscuro: cuida só do tema claro/escuro (RF6).
// Guarda se o tema escuro está ligado, alterna com alternarTema e
// coloca/remove a classe dark no elemento raiz (<html>), para o
// Tailwind v4 aplicar as variantes dark: na página inteira.
export function useTemaEscuro() {
  const [temaEscuro, setTemaEscuro] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle("dark", temaEscuro)
  }, [temaEscuro])

  function alternarTema() {
    setTemaEscuro((atual) => !atual)
  }

  return { temaEscuro, alternarTema }
}
