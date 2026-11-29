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
    <main>
      {cargando && (
        <p>
          Cargando perfil...
        </p>
      )}
      {error && (
        <p>
          {error}
        </p>
      )}
      {!cargando && !error && perfil && (
        <>
          <button
            onClick={() => navigate("/profiles")}
          >
            <span>←</span> Volver
          </button>
          <section>
            <div>
              <img src={perfil.avatar} alt={perfil.nombre} loading="lazy" className="w-40" />
            </div>
            <div>
              <p>DETALLE DE PERFIL</p>
              <h1>
                {perfil.nombre}
              </h1>
              
              <div>
                <button
                  onClick={() => navigate(`/profiles/${perfil._id}/edit`)}
                >
                  Editar perfil
                </button>
                <button
                  onClick={() => setDeleting(true)}
                >
                  Eliminar
                </button>               
              </div>
            </div>
          </section>
          {deleting && (
            <div>
              <section>
                <p>CONFIRMAR ACCIÓN</p>
                <h2>¿Eliminar este perfil?</h2>
                <p>
                  “{perfil.nombre}” se quitará de tu colección. Esta acción no se puede deshacer.
                </p>
                <div>
                  <button
                    onClick={() => setDeleting(false)}
                    disabled={isDeleting}
                  >
                    Cancelar
                  </button>
                  <button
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