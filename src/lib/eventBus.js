// Event bus simples no padrão Observer: quem dispara uma ação publica
// um evento e quem se interessa se inscreve para recebê-lo, sem props
// ligando os dois lados. É o que sustenta o painel de atividade (RF8).

const listeners = new Map()

/**
 * Inscreve um ouvinte em um evento.
 * @param {string} event - nome do evento (ex.: "atividade")
 * @param {(payload: object) => void} callback - função chamada a cada emit
 * @returns {() => void} função de cancelamento (unsubscribe) da inscrição
 */
export function subscribe(event, callback) {
  if (!listeners.has(event)) {
    listeners.set(event, new Set())
  }
  listeners.get(event).add(callback)

  // O retorno é a função de cancelamento: quem assina guarda e chama
  // no cleanup do useEffect, para não duplicar eventos ao remontar.
  return function unsubscribe() {
    listeners.get(event)?.delete(callback)
  }
}

/**
 * Publica um evento para todos os ouvintes inscritos.
 * @param {string} event - nome do evento
 * @param {object} payload - dados da ação (ex.: { text: "Livro emprestado" })
 * @returns {void}
 */
export function emit(event, payload) {
  listeners.get(event)?.forEach((callback) => callback(payload))
}
