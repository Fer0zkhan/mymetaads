import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const _warn = console.warn; console.warn = (...a: unknown[]) => { if (typeof a[0] === 'string' && a[0].includes('THREE.Clock')) return; _warn(...a) }

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

