import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { usePerfilesContext } from "../../../contexts/PerfilesContext.jsx"
import { useAuthContext } from "../../../contexts/AuthContext.jsx"

function Perfiles() {
  
  const [cargando, setCargando] = useState(false)
  const [error , setError ] = useState('')
  const { obtenerPerfiles, seleccionarPerfil, perfiles, setPerfiles } = usePerfilesContext()
  const { userToken, setUserToken, setProfileToken } = useAuthContext()
  const navigate = useNavigate();


  const mostrarPerfiles = async () => {
    if(!userToken) {
      navigate('/login')
      return
    }
    setCargando(true)
    setError(null)
    try {
      const datos = await obtenerPerfiles()
      setPerfiles(datos)
    } catch {
      if(error.response?.status === 401) {
        setUserToken(null)
        navigate('/login')
        return
      }
      setError('Error al obtener los perfiles')
    } finally {
      setCargando(false)
    }
  }


  useEffect(() => {
    mostrarPerfiles()
  }, [])


  const handleSeleccionarPerfil = async (perfilId) => {
    try {
      const respuesta = await seleccionarPerfil(perfilId)
      setProfileToken(respuesta.token)
      navigate('/games')
    } catch {
      setError('Error al acceder al perfil')
    }
  }


  return (
    <div>

      {cargando && (
        <p>
          Cargando perfiles...
        </p>
      )}

      {!cargando && (
        <>
          <h1>Seleccioná tu perfil</h1>
          <button onClick={() => navigate('/profiles/create')}>Agregar perfil</button>

          {perfiles.map((perfil) => (
            <div key={perfil._id}>
              <button onClick={() => handleSeleccionarPerfil(perfil._id)}>
                <img src={perfil.avatar} alt={perfil.nombre} className="w-40"></img>
              </button>
              <h2>{perfil.nombre}</h2>
              <p>{perfil.rol}</p>
              <button onClick={() => navigate(`/profiles/${perfil._id}`)}>Detalle</button>
            </div>
          ))}
        </>
      )}
    </div>
  )
}

export default Perfiles
