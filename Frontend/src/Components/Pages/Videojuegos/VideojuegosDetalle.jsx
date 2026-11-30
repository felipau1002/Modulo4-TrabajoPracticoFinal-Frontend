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
    <main>
      {cargando && (
        <p>
          Cargando juego...
        </p>
      )}
      {error && (
        <p>
          {error}
        </p>
      )}
      {!cargando && !error && juego && (
        <>
          <button
            onClick={() => navigate("/games")}
          >
            <span>←</span> Volver
          </button>
          <section>
            <div>
              <img src={juego.imagen} alt={juego.nombre} loading="lazy" className="w-3xl" />
            </div>
            <div>
              <p>DETALLE DE JUEGO</p>

              {guardado ? (
                <button 
                type="button" 
                onClick={() => {quitarDeFavoritos(juego._id)}}>- <span>Favoritos</span></button>
              ):(
                <button 
                type="button"  
                onClick={() => {agregarAFavoritos(juego)}}>+ <span>Favoritos</span></button>
              )}

              <h1>
                {juego.nombre} 
              </h1>

              <p className="flex justify-end">
                {new Date(juego.fechaLanzamiento).toLocaleString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </p>

              <p>{juego.ratingEdad === "Everyone" 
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

              <p>
                {juego.descripcion}
              </p>
              

              <ul>
                <p>Generos:</p>
                {juego.generos.map((genero) => (
                  <li key={genero}>{genero}</li>
                ))}
              </ul>

              <ul>
                <p>Plataformas:</p>
                {juego.plataformas.map((plataforma) => (
                  <li key={plataforma}>{plataforma}</li>
                ))}
              </ul>

              
              {rol === 'admin' && (
                <div>
                  <button
                    onClick={() => navigate(`/games/${juego._id}/edit`)}
                  >
                    Editar juego
                  </button>
                  <button
                    onClick={() => setDeleting(true)}
                  >
                    Eliminar juego
                  </button>               
                </div>
              )}
            </div>
          </section>

          {deleting && (
            <div>
              <section>
                <p>CONFIRMAR ACCIÓN</p>
                <h2>¿Eliminar este juego?</h2>
                <p>
                  “{juego.nombre}” se quitará de la colección. Esta acción no se puede deshacer.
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

export default VideojuegoDetalle