import API from "./api";


function perfilesFunctions() {

  async function obtenerPerfiles() {
    const response = await API.get('/profiles')
    return response.data
  }

  async function obtenerPerfilPorId(id) {
    const response = await API.get(`/profiles/${id}`)
    return response.data
  }

  async function crearPerfil(perfil) {
    const response = await API.post('/profiles', perfil)
    return response.data
  }

  async function editarPerfil(id, perfilEditado) {
    const response = await API.put(`/profiles/${id}`, perfilEditado)
    return response.data
  }

  async function eliminarPerfil(id) {
    const response = await API.delete(`/profiles/${id}`)
    return response.data
  }

  async function seleccionarPerfil(perfilId) {
    const response = await API.post(`/select/${perfilId}`)
    return response.data
  }

  return{ obtenerPerfiles, obtenerPerfilPorId, crearPerfil, editarPerfil, eliminarPerfil, seleccionarPerfil }
}

export default perfilesFunctions






