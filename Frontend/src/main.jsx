import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import { AuthProvider } from './contexts/AuthContext.jsx'
import { PerfilesProvider } from './contexts/PerfilesContext.jsx'
import { VideojuegosProvider } from './contexts/VideojuegosContext.jsx'
import { FavoritosProvider } from './contexts/FavoritosContext.jsx'
import { ThemeProvider } from './contexts/ThemeContext.jsx'


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthProvider>
      <PerfilesProvider>
        <VideojuegosProvider>
          <FavoritosProvider>
            <ThemeProvider>
              <App />
            </ThemeProvider>
          </FavoritosProvider>
        </VideojuegosProvider>
      </PerfilesProvider>
    </AuthProvider>
  </BrowserRouter>
)