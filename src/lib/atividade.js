import { emit } from "./eventBus"

// registrarAtividade: único lugar que monta o evento "atividade".
// Quem faz uma ação (emprestar, filtrar, reservar, consultar) só chama
// esta função com o texto; o formato do evento e o horário ficam aqui,
// para não repetir o mesmo bloco em cada componente.
export function registrarAtividade(text) {
  emit("atividade", {
    text,
    time: new Date().toLocaleTimeString("pt-BR"),
  })
}
