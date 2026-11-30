import videojuegosFunctions from '../Services/videojuegosFunctions.js'
import { useState, useContext, createContext } from "react"


const VideojuegosContext = createContext(null)


export function VideojuegosProvider({children}) {

  const valor = videojuegosFunctions()

  const [juegos, setJuegos] = useState([])

  return (
    <VideojuegosContext.Provider value={{...valor, juegos, setJuegos}}>
      {children}
    </VideojuegosContext.Provider>
  )
}


export function useVideojuegosContext() {
  const contexto = useContext(VideojuegosContext)

  if (!contexto) {
    throw new Error('useVideojuegosContext() tiene que usarse adentro de <VideojuegosProvider>')
  }

  return contexto
}