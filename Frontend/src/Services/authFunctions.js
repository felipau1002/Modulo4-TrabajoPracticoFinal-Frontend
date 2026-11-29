import API from "./api";



function authFunctions() {

  async function registrarse(datos) {
    const response = await API.post('/register', datos)
    return response.data
  }


  async function iniciarSesion(datos) {
    const response = await API.post('/login', datos)
    return response.data
  }


  return { registrarse, iniciarSesion }
}


export default authFunctions