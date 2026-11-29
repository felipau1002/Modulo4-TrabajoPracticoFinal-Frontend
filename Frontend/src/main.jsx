import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import { AuthProvider } from './contexts/AuthContext.jsx'
import { PerfilesProvider } from './contexts/PerfilesContext.jsx'


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthProvider>
      <PerfilesProvider>
        <App />
      </PerfilesProvider>
    </AuthProvider>
  </BrowserRouter>
)
