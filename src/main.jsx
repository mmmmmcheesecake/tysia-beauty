import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Fonty hostowane lokalnie (bez zależności od Google Fonts)
import '@fontsource/gilda-display/400.css'
import '@fontsource/cormorant-garamond/400-italic.css'
import '@fontsource/cormorant-garamond/500-italic.css'
import '@fontsource-variable/jost'

import './styles/tokens.css'
import './styles/base.css'
import App from './App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
