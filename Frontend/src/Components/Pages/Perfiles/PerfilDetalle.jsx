import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import { usePerfilesContext } from "../../../contexts/PerfilesContext.jsx";



const PerfilDetalle = () => {

  const [perfil, setPerfil] = useState(null)
  const [cargando, setCargando] = useState(false)
  const [error , setError ] = useState('')
  const [deleting, setDeleting] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const { obtenerPerfilPorId, eliminarPerfil } = usePerfilesContext()
  const { id } = useParams()
  
  const navigate = useNavigate()


  const detallePerfil = async () => {
    setCargando(true)
    setError(null)
    try {
      const datos = await obtenerPerfilPorId(id)
      setPerfil(datos)
    } catch {
      setError('Error al obtener el perfil')
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    detallePerfil()
  }, [id])


  const handleEliminar = async () => {
    setIsDeleting(true)
    try {
      await eliminarPerfil(id)
      navigate("/profiles")
    } catch {
      setError('Error al eliminar el perfil')
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <main className="page-shell">
      {cargando && (
        <p className="status-message">
          Cargando perfil...
        </p>
      )}
      {error && (
        <p className="status-message text-app-danger">
          {error}
        </p>
      )}
      {!cargando && !error && perfil && (
        <>
          <button
            className="button-quiet mb-6"
            onClick={() => navigate("/profiles")}
          >
            <span aria-hidden="true">←</span> Volver a perfiles
          </button>
          <section className="surface-card flex flex-col items-center gap-8 p-6 sm:flex-row sm:p-10">
            <div className="shrink-0">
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
            </div>
            <div className="flex-1 text-center sm:text-left">
              <p className="page-eyebrow">Colección personal · Perfil</p>
              <h1 className="page-heading">
                {perfil.nombre}
              </h1>
              <p className="page-copy mt-3">Tu espacio de juego está listo para organizarse. Administrá el perfil o volvé a tu colección.</p>
              
              <div className="mt-6 flex flex-wrap justify-center gap-3 sm:justify-start">
                <button
                  className="button-primary"
                  onClick={() => navigate(`/profiles/${perfil._id}/edit`)}
                >
                  Editar perfil
                </button>
                <button
                  className="button-danger"
                  onClick={() => setDeleting(true)}
                >
                  Eliminar
                </button>               
              </div>
            </div>
          </section>
          {deleting && (
            <div className="modal-backdrop" role="presentation">
              <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="delete-profile-title">
                <p className="page-eyebrow">Confirmar acción</p>
                <h2 className="text-xl font-bold" id="delete-profile-title">¿Eliminar este perfil?</h2>
                <p className="muted-copy mt-3">
                  “{perfil.nombre}” se quitará de tu colección. Esta acción no se puede deshacer.
                </p>
                <div className="mt-6 flex justify-end gap-3">
                  <button
                    className="button-secondary"
                    onClick={() => setDeleting(false)}
                    disabled={isDeleting}
                  >
                    Cancelar
                  </button>
                  <button
                    className="button-danger"
                    onClick={handleEliminar}
                    disabled={isDeleting}
                  >
                    {isDeleting ? "Eliminando..." : "Sí, eliminar"}
                  </button>
                </div>
              </section>
            </div>
          )}
        </>
      )}
    </main>
  )
}

export default PerfilDetalle