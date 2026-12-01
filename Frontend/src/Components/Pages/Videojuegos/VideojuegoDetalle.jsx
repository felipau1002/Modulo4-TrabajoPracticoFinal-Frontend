import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import { useVideojuegosContext } from "../../../contexts/VideojuegosContext.jsx"
import { useFavoritosContext } from "../../../contexts/FavoritosContext.jsx"
import { usePerfilesContext } from "../../../contexts/PerfilesContext.jsx"

const VideojuegoDetalle = () => {

  const [juego, setJuego] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error , setError ] = useState('')
  const [deleting, setDeleting] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const { obtenerVideojuegoPorID, eliminarVideojuego } = useVideojuegosContext()
  const { estaEnFavoritos, agregarAFavoritos, quitarDeFavoritos } = useFavoritosContext()
  const { rol } = usePerfilesContext()
  const { id } = useParams()

  const guardado = juego ? estaEnFavoritos(juego._id) : false
  const navigate = useNavigate()


  const detalleJuego = async () => {
    setCargando(true)
    setError(null)
    try {
      const datos = await obtenerVideojuegoPorID(id)
      setJuego(datos)
    } catch {
      setError('Error al obtener el juego')
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    detalleJuego()
  }, [id])


  const handleEliminar = async () => {
    setIsDeleting(true)
    try {
      await eliminarVideojuego(id)
      navigate("/games")
    } catch {
      setError('Error al eliminar el juego')
    } finally {
      setIsDeleting(false)
    }
  }


  return (
    <main className="pb-12">
      {cargando && (
        <p className="page-shell status-message">
          Cargando juego...
        </p>
      )}
      {error && (
        <p className="page-shell status-message text-app-danger">
          {error}
        </p>
      )}
      {!cargando && !error && juego && (
        <>
          <section className="game-detail-hero">
            <img
              src={juego.imagen}
              alt={juego.nombre}
              fetchPriority="high"
              className="game-detail-hero-image"
            />
            <div className="game-detail-hero-gradient" aria-hidden="true" />
            <div className="absolute inset-x-0 top-5 z-10 mx-auto w-full max-w-280 px-5">
              <button
                className="button-secondary"
                onClick={() => navigate("/games")}
              >
                <span aria-hidden="true">←</span> Volver a mi colección
              </button>
            </div>
          </section>
          <section className="relative z-10 mx-auto -mt-14 w-full max-w-280 px-5">
            <div className="surface-card p-6 sm:p-8">
              <p className="page-eyebrow">Detalle de juego</p>

              {guardado ? (
                <button 
                className="button-quiet button-remove-favorite float-right"
                type="button" 
                onClick={() => {quitarDeFavoritos(juego._id)}}>♥ <span>Quitar de favoritos</span></button>
              ):(
                <button 
                className="button-primary float-right"
                type="button"  
                onClick={() => {agregarAFavoritos(juego)}}>♡ <span>Agregar a favoritos</span></button>
              )}

              <h1 className="page-heading mt-3">
                {juego.nombre} 
              </h1>

              <p className="mt-4 text-sm text-app-secondary">
                {new Date(juego.fechaLanzamiento).toLocaleString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </p>

              <p className="mt-3 inline-flex rounded-full bg-app-raised px-3 py-1 text-xs text-app-muted">{juego.ratingEdad === "Everyone" 
                ? "Apto para todo público"
                : juego.ratingEdad === "Everyone 10+"
                ? "Todos +10"
                : juego.ratingEdad === "Teen"
                ? "Adolescentes"
                : juego.ratingEdad === "Mature"
                ? "Adolescentes +17"
                : juego.ratingEdad === "Adults Only"
                ? "Solo adultos (+18)"
                : "Clasificación pendiente" }
              </p>

              <p className="page-copy mt-5">
                {juego.descripcion}
              </p>
              
              <ul className="mt-6">
                <p className="mb-2 text-sm font-semibold">Géneros</p>
                <div className="flex flex-wrap gap-2">{juego.generos.map((genero) => (
                  <li className="list-none rounded-full border border-app-border px-3 py-1 text-xs text-app-muted" key={genero}>{genero}</li>
                ))}</div>
              </ul>

              <ul className="mt-5">
                <p className="mb-2 text-sm font-semibold">Plataformas</p>
                <div className="flex flex-wrap gap-2">{juego.plataformas.map((plataforma) => (
                  <li className="list-none rounded-full bg-app-raised px-3 py-1 text-xs text-app-muted" key={plataforma}>{plataforma}</li>
                ))}</div>
              </ul>

              
              {rol === 'admin' && (
                <div className="mt-8 flex flex-wrap gap-3 border-t border-app-border pt-5">
                  <button
                    className="button-primary"
                    onClick={() => navigate(`/games/${juego._id}/edit`)}
                  >
                    Editar juego
                  </button>
                  <button
                    className="button-danger"
                    onClick={() => setDeleting(true)}
                  >
                    Eliminar juego
                  </button>               
                </div>
              )}
            </div>
          </section>

          {deleting && (
            <div className="modal-backdrop" role="presentation">
              <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="delete-game-title">
                <p className="page-eyebrow">Confirmar acción</p>
                <h2 className="text-xl font-bold" id="delete-game-title">¿Eliminar este juego?</h2>
                <p className="muted-copy mt-3">
                  “{juego.nombre}” se quitará de la colección. Esta acción no se puede deshacer.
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

export default VideojuegoDetalle