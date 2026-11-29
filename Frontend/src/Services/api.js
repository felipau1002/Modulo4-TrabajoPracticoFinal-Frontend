import axios from 'axios'


const API = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  headers: { "Content-Type": "application/json" }
})


API.interceptors.request.use((config) => {
    
    const userToken = localStorage.getItem('user:token')
    const profileToken = localStorage.getItem('profile:token')

    const necesitasUsuario =
        config.url.includes('/profiles') ||
        config.url.includes('/select')


    let token

    if(necesitasUsuario) {
        token = JSON.parse(userToken)
    } else {
        token = JSON.parse(profileToken)
    }

    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }

    return config
})



export default API