import { useEffect, useState, createContext, useContext } from "react"
import useToggle from "../Hooks/useToggle.js"


const ThemeContext = createContext(null)

const THEME_STORAGE_KEY = "gameshelf-theme"


function obtenerTema() {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === "dark"
  } catch {
    return false
  }
}


export function ThemeProvider({children}) {
  
  const { isOn: theme, toggle: toggleTheme } = useToggle(obtenerTema)

  const tema = theme ? "dark" : "light"

  useEffect(() => {
    document.documentElement.dataset.theme = tema
    try {
      localStorage.setItem(THEME_STORAGE_KEY, tema)
    } catch (error) {
      console.error(error)
    }
  }, [tema])


  return (
    <ThemeContext.Provider value={{ theme: tema, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}



export function useThemeContext() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error("useTheme() tiene que usarse adentro de <ThemeProvider>")
  }
  return context
}