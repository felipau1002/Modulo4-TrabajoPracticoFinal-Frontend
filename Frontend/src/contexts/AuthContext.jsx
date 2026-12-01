import authFunctions from "../Services/authFunctions.js";
import { useContext, createContext } from "react";
import useLocalStorage from "../Hooks/useLocalStorage.js"


const AuthContext = createContext(null)


export function AuthProvider({children}) {

  const valor = authFunctions()

  const [userToken, setUserToken] = useLocalStorage('user:token', null)
  const [profileToken, setProfileToken] = useLocalStorage('profile:token', null)
  const [perfilId, setPerfilId] = useLocalStorage('perfil:id', null)

  return (
    <AuthContext.Provider value={{...valor, userToken, setUserToken, profileToken, setProfileToken, perfilId, setPerfilId}}>
      {children}
    </AuthContext.Provider>
  )
}


export function useAuthContext() {
  const contexto = useContext(AuthContext)

  if (!contexto) {
    throw new Error('useAuthContext() tiene que usarse adentro de <AuthProvider>')
  }

  return contexto
}