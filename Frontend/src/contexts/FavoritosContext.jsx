import useFavoritos from "../Hooks/useFavoritos.js"
import { useAuthContext } from './AuthContext.jsx'
import { useContext, createContext } from "react"


const FavoritosContext = createContext(null)


export function FavoritosProvider({children}) {

  const { perfilId } = useAuthContext()

  const valor = useFavoritos(perfilId)

  return (
    <FavoritosContext.Provider value={{...valor}}>
      {children}
    </FavoritosContext.Provider>
  )
}


export function useFavoritosContext() {
  const contexto = useContext(FavoritosContext)

  if (!contexto) {
    throw new Error('useFavoritosContext() tiene que usarse adentro de <FavoritosProvider>')
  }

  return contexto
}