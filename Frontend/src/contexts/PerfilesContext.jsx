import perfilesFunctions from "../Services/perfilesFunctions.js";
import { useState, useContext, createContext } from "react";


const PerfilesContext = createContext(null)


export function PerfilesProvider({children}) {

  const valor = perfilesFunctions()

  const [perfiles, setPerfiles] = useState([])

  return (
    <PerfilesContext.Provider value={{...valor, perfiles, setPerfiles}}>
      {children}
    </PerfilesContext.Provider>
  )
}


export function usePerfilesContext() {
  const contexto = useContext(PerfilesContext)

  if (!contexto) {
    throw new Error('usePerfilesContext() tiene que usarse adentro de <PerfilesProvider>')
  }

  return contexto
}