import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { usePerfilesContext } from "../../../contexts/PerfilesContext.jsx"
import { useAuthContext } from "../../../contexts/AuthContext.jsx"

function Perfiles() {
  
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState('')

  const { obtenerPerfiles, seleccionarPerfil, perfiles, setPerfiles, setRol, setClasificacionEdad } = usePerfilesContext()
  const { userToken, setUserToken, setProfileToken, setPerfilId } = useAuthContext()

  const navigate = useNavigate()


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
      setPerfilId(perfilId)
      setRol(respuesta.perfil.rol)
      setClasificacionEdad(respuesta.perfil.clasificacionEdad)
      navigate('/games')
    } catch {
      setError('Error al acceder al perfil')
    }
  }


  return (
    <main className="page-shell flex flex-col">

      {cargando && (
        <p className="status-message">
          Cargando perfiles...
        </p>
      )}

      {!cargando && (
        <>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="page-eyebrow">GameShelf · Espacios personales</p>
              <h1 className="page-heading">¿Quién está jugando?</h1>
              <p className="page-copy">Elegí un perfil para continuar con tu colección.</p>
            </div>
            <button className="button-primary" onClick={() => navigate('/profiles/create')}>＋ Agregar perfil</button>
          </div>

          {error && <p className="status-message mb-5 text-app-danger">{error}</p>}

          <div className="flex flex-1 items-center">
            {perfiles.length ? (
              <div className="profile-grid w-full">
                {perfiles.map((perfil) => (
                  <article className="profile-card text-center" key={perfil._id}>
                    <button className="profile-select-button mx-auto block" onClick={() => handleSeleccionarPerfil(perfil._id)} aria-label={`Seleccionar el perfil ${perfil.nombre} y entrar a su colección`}>
                      <span className="profile-avatar-frame">
                        <span className="profile-avatar-clip">
                          {perfil.avatar ? (
                            <div>
                              <img
                                src={perfil.avatar}
                                alt={perfil.nombre}
                                loading="lazy"
                                className="profile-avatar-image"
                              />
                            </div>
                          ) : (
                            <span className="profile-avatar-alt" role="img" aria-label={perfil.nombre}>
                              {perfil.nombre}
                            </span>
                          )}
                        </span>
                      </span>
                    </button>
                    <h2 className="mt-4 font-semibold text-app-text">{perfil.nombre}</h2>
                    <p className="muted-copy mt-1 capitalize">{perfil.rol}</p>
                    <button className="button-quiet button-profile-switch mt-4 w-full" onClick={() => navigate(`/profiles/${perfil._id}`)}>Ver detalles →</button>
                  </article>
                ))}
              </div>
            ) : (
              <section className="surface-card w-full p-8 text-center">
                <p className="text-lg font-semibold">Todavía no hay perfiles</p>
                <p className="muted-copy mt-2">Creá un espacio para empezar a organizar tus juegos.</p>
              </section>
            )}
          </div>
        </>
      )}
    </main>
  )
}

export default Perfiles