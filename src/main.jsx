import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/style.css'
import './styles/auth.css'
import './styles/bees.css'
import './styles/lives.css'
import './styles/listes.css'
import { AuthProvider } from './features/auth/AuthContext'
import App from './App.jsx'
import { Toaster } from 'react-hot-toast'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <App />
      <Toaster position="top-right" />
    </AuthProvider>
  </StrictMode>,
)