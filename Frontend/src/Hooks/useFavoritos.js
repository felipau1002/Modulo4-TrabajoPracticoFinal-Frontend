import useLocalStorage from "./useLocalStorage.js"


function useFavoritos(perfilId) {

  const [favoritos, setFavoritos] = useLocalStorage(`favoritos:${perfilId}`, [])
  

  const estaEnFavoritos = (id) => {
    return favoritos.some((juego) => juego._id === id)
  }

  const agregarAFavoritos = (juego) => {
    setFavoritos((prev) => {
      if(prev.some((j) => j._id === juego._id)) return prev

      return[...prev, juego]
    })
  }

  const quitarDeFavoritos = (id) => {
    setFavoritos((prev) => prev.filter((juego) => juego._id !== id))
  }

  const totalFavoritos = favoritos.length

  
  return { favoritos, estaEnFavoritos, agregarAFavoritos, quitarDeFavoritos, totalFavoritos }
}


export default useFavoritos