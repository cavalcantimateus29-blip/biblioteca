// main.jsx: ponto de entrada. Só monta o App na página e importa o CSS
// global. Nenhuma regra do projeto mora aqui; para mudar a tela, comece
// por src/App.jsx e siga para a pasta do pedaço que quer mudar.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
