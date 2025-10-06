/**
 *! React.StrictMode: 🔥
 * -----------------
 * - Es una herramienta de desarrollo que ayuda a detectar problemas potenciales en la aplicación.
 * - Solo está activo en modo desarrollo (NO afecta producción).
 * - Monta y desmonta componentes dos veces de manera intencional para detectar efectos secundarios inseguros.
 * - Muestra advertencias sobre prácticas obsoletas o riesgosas en la consola.
 * - Recomendado mantenerlo activado mientras desarrollas, aunque en producción no tendrá impacto.
 * 
 * createRoot:
 * -----------
 * - Es la API moderna de React 18 para renderizar la aplicación en el DOM.
 * - Se recomienda usar `createRoot` en lugar de `ReactDOM.render` (obsoleto desde React 18).
 * - `document.getElementById('root')!` asegura que el elemento root exista en el index.html.
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import FirstStepsApp from './components/FirstStepsApp'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <FirstStepsApp/>
  </StrictMode>
)
