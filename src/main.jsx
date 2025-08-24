import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Cyborg from './components/Cyborg.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div style={{minHeight:"100vh", background:"#0b0c10", display:"grid", placeItems:"center"}}>
      <Cyborg scale={1} mood="neutral" />
    </div>
    <App />
  </StrictMode>,
)
