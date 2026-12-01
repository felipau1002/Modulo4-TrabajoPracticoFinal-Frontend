import { useState, useEffect } from "react"


function useLocalStorage(clave, valorInicial) {

  const [valor, setValor] = useState(() => {
    try {
      const guardado = localStorage.getItem(clave)

      return guardado ? JSON.parse(guardado) : valorInicial
    } catch (error) {
      return valorInicial
    }

  })


  useEffect(() => {
    try {
      const guardado = localStorage.getItem(clave)
      setValor(guardado ? JSON.parse(guardado) : valorInicial)
    } catch (error) {
      setValor(valorInicial)
    }
  }, [clave])


  useEffect(() => {
    localStorage.setItem(clave, JSON.stringify(valor))
  }, [clave, valor])


  return [valor, setValor]
  
}

export default useLocalStorage