import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ToastProvide from './toastContext/ToastProvide.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ToastProvide>
      <App />
    </ToastProvide>
  </StrictMode>,
)
