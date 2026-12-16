import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import './components/StudioPage.css'
import Flow from './components/Flow'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Flow>
        <App />
      </Flow>
    </BrowserRouter>
  </StrictMode>,
)
