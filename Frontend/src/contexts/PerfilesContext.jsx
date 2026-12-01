import perfilesFunctions from "../Services/perfilesFunctions.js"
import useLocalStorage from "../Hooks/useLocalStorage.js"
import { useState, useContext, createContext } from "react"


const PerfilesContext = createContext(null)


export function PerfilesProvider({children}) {

  const valor = perfilesFunctions()

  const [perfiles, setPerfiles] = useState([])
  const [rol, setRol] = useState('')
  const [clasificacionEdad, setClasificacionEdad] = useLocalStorage('clasificacionEdad', '')

  return (
    <PerfilesContext.Provider value={{...valor, perfiles, setPerfiles, rol, setRol, clasificacionEdad, setClasificacionEdad}}>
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