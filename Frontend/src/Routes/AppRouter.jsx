import { Routes, Route } from "react-router"
import Inicio from "../Components/Pages/Inicio/Inicio.jsx"
import Registro from "../Components/Pages/Login/Registro.jsx"
import Login from "../Components/Pages/Login/Login.jsx"
import Perfiles from "../Components/Pages/Perfiles/Perfiles.jsx"
import CrearPerfil from "../Components/Pages/Perfiles/CrearPerfil.jsx"
import PerfilDetalle from "../Components/Pages/Perfiles/PerfilDetalle.jsx"
import EditarPerfil from "../Components/Pages/Perfiles/EditarPerfil.jsx"
import Videojuegos from "../Components/Pages/Videojuegos/Videojuegos.jsx"
import VideojuegoDetalle from "../Components/Pages/Videojuegos/VideojuegoDetalle.jsx"
import AgregarVideojuego from "../Components/Pages/Videojuegos/AñadirVideojuego.jsx"
import EditarVideojuego from "../Components/Pages/Videojuegos/EditarVideojuego.jsx"



const AppRouter = () => {
  return (
    <Routes>
      <Route path='/' element={<Inicio />}/>
      <Route path='/register' element={<Registro />}/>
      <Route path='/login' element={<Login />} />
      <Route path='/profiles' element={<Perfiles />}/>
      <Route path='/profiles/create' element={<CrearPerfil />}/>
      <Route path='/profiles/:id' element={<PerfilDetalle />}/>
      <Route path='/profiles/:id/edit' element={<EditarPerfil />}/>
      <Route path='/games' element={<Videojuegos />}/>
      <Route path='/games/add' element={<AgregarVideojuego />}/>
      <Route path='/games/:id' element={<VideojuegoDetalle />}/>
      <Route path='/games/:id/edit' element={<EditarVideojuego />}/>
    </Routes>
  )
}


export default AppRouter