import { Routes, Route } from "react-router"
import Registro from "../Components/Pages/Login/Registro.jsx"
import Login from "../Components/Pages/Login/Login.jsx"
import Perfiles from "../Components/Pages/Perfiles/Perfiles.jsx"




const AppRouter = () => {
  return (
    <Routes>
      <Route path='/register' element={<Registro />}/>
      <Route path='/login' element={<Login />} />
      <Route path='/profiles' element={<Perfiles />}/>
    </Routes>
  )
}


export default AppRouter