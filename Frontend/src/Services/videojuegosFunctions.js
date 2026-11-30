import API from './api.js'



function videojuegosFunctions() {

  async function obtenerVideojuegos(params) {
    const response = await API.get('/games', { params })
    return response.data
  }


  async function obtenerVideojuegoPorID(id) {
    const response = await API.get(`/games/${id}`)
    return response.data
  }


  async function agregarVideojuego(videojuego) {
    const response = await API.post('/games', videojuego)
    return response.data
  }


  async function editarVideojuego(id, datosEditados) {
    const response = await API.put(`/games/${id}`, datosEditados)
    return response.data
  }


  async function eliminarVideojuego(id) {
    const response = await API.delete(`/games/${id}`)
    return response.data
  }


  return { obtenerVideojuegos, obtenerVideojuegoPorID, agregarVideojuego, editarVideojuego, eliminarVideojuego }
}


export default videojuegosFunctions