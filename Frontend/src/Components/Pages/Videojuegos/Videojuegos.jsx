import { useEffect, useState } from "react"
import { useNavigate, useSearchParams } from "react-router"
import { useVideojuegosContext } from '../../../contexts/VideojuegosContext.jsx'
import { useAuthContext } from "../../../contexts/AuthContext.jsx"
import { usePerfilesContext } from "../../../contexts/PerfilesContext.jsx"
import SeccionTarjetas from './SeccionTarjetas.jsx'
import useToggle from '../../../Hooks/useToggle.js'
import Navbar from "../../Layout/Navbar.jsx"
import PanelFavoritos from "../../ui/PanelFavoritos.jsx"



const Videojuegos = () => {

  const [cargando, setCargando] = useState(false)
  const [error , setError ] = useState('')
  const [pagina, setPagina] = useState(1)
  const [fechaLanzamiento, setFechaLanzamiento] = useState('')
  const [ratingEdad, setRatingEdad] = useState('')
  const [totalPaginas, setTotalPaginas] = useState(0)
  const [busqueda, setBusqueda] = useState('')
  const [searchParams, setSearchParams] = useSearchParams()

  const { profileToken, setProfileToken } = useAuthContext()
  const { rol, clasificacionEdad } = usePerfilesContext()
  const { obtenerVideojuegos, juegos, setJuegos } = useVideojuegosContext()
  const { isOn, toggle } = useToggle()

  const navigate = useNavigate()


  const mostrarJuegos = async () => {
    if(!profileToken) {
      navigate('/profiles')
      return
    }
    setCargando(true)
    setError(null)
    try {
      const datos = await obtenerVideojuegos({pagina, fechaLanzamiento, ratingEdad, busqueda})
      setJuegos(datos.videojuegos)
      setTotalPaginas(datos.totalPaginas)
    } catch (error) {
      if(error.response?.status === 401) {
        setProfileToken(null)
        navigate('/profiles')
        return
      }
      setError('Error al obtener los juegos')
    } finally {
      setCargando(false)
    }
  }
  console.log(clasificacionEdad)

  useEffect(() => {
    const params = {}
    if(busqueda) params.busqueda = busqueda
    if(fechaLanzamiento) params.fechaLanzamiento = fechaLanzamiento
    if(ratingEdad) params.ratingEdad = ratingEdad
    if(pagina) params.pagina = pagina

    setSearchParams(params)
  }, [pagina, fechaLanzamiento, ratingEdad, busqueda])


  useEffect(() => {
    if(clasificacionEdad === "infantil") {
      setRatingEdad("Everyone 10+")
    }
    if(clasificacionEdad === "adolescente") {
      setRatingEdad("Teen")
    }
  }, [clasificacionEdad])
  


  useEffect(() => {
    mostrarJuegos()
  }, [pagina, fechaLanzamiento, ratingEdad, busqueda])
  



  const handleCambiarPerfil = () => {
    setProfileToken(null)
    navigate('/profiles')
  }
  

  return (
    <>
      <header>
        <Navbar 
          busqueda={busqueda}
          setBusqueda={setBusqueda}
          setPagina={setPagina}
          toggle={toggle}
        />
      </header>


      <main className="page-shell">
        <section className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="page-eyebrow">Biblioteca personal · Temporada actual</p>
            <h1 className="page-heading">Mi colección</h1>
            <p className="page-copy">Explorá el catálogo y encontrá tu próxima aventura.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="button-secondary button-profile-switch" onClick={handleCambiarPerfil}>Cambiar de perfil</button>
            {rol === 'admin' && (
              <button className="button-primary" onClick={() => navigate("/games/add")}>
                <span aria-hidden="true">＋</span> Agregar juego
              </button>
            )}
          </div>
        </section>
        
        <section className="filter-panel mb-6">
          <div className="filter-heading">
            <span className="filter-icon" aria-hidden="true">⌕</span>
            <div>
              <h2>Filtros</h2>
              <p>Ajustá el catálogo a lo que estás buscando.</p>
            </div>
          </div>
          <div className="filter-controls">
            <label className="filter-field">
              Año de lanzamiento
              <select className="toolbar-select" value={fechaLanzamiento} onChange={(e) => {
                setFechaLanzamiento(e.target.value)
                setPagina(1)
              }}>
              <option value="">Todos los años</option>
              <option value="2010">2010</option>
              <option value="2011">2011</option>
              <option value="2012">2012</option>
              <option value="2013">2013</option>
              <option value="2014">2014</option>
              <option value="2015">2015</option>
              <option value="2016">2016</option>
              <option value="2017">2017</option>
              <option value="2018">2018</option>
              <option value="2019">2019</option>
              <option value="2020">2020</option>
              <option value="2021">2021</option>
              <option value="2022">2022</option>
              </select>
            </label>

            {clasificacionEdad === 'adulto' && (
              <label className="filter-field">
                Clasificación por edad
                <select className="toolbar-select" value={ratingEdad} onChange={(e) => {
                  setRatingEdad(e.target.value)
                  setPagina(1)
                }}>
                <option value="">Sin filtro</option>
                <option value="Everyone">0+</option>
                <option value="Everyone 10+">10+</option>
                <option value="Teen">12+</option>
                <option value="Mature">17+</option>
                <option value="Adults Only">18+</option>
                </select>
              </label>
            )}
          
            {clasificacionEdad === 'adolescente' && (
              <label className="filter-field">
                Clasificación por edad
                <select className="toolbar-select" value={ratingEdad} onChange={(e) => {
                  setRatingEdad(e.target.value)
                  setPagina(1)
                }}>
                <option value="Teen">Sin filtro</option>
                <option value="Everyone">0+</option>
                <option value="Everyone 10+">10+</option>
                <option value="Teen">12+</option>
                </select>
              </label>
            )}
          </div>
        </section>

        {cargando && (
          <div className="status-message">
            Cargando juegos...
          </div>
        )}
        {error && (
          <div className="status-message flex flex-wrap items-center justify-between gap-3 text-app-danger">
            <p>{error}</p>
            <button className="button-secondary text-app-text"
              onClick={() => navigate('/games')}
            >
              Reintentar
            </button>
          </div>
        )}
        {!cargando && !error && juegos.length > 0 && <SeccionTarjetas juegos={juegos} />}
        {!cargando && !error && juegos.length === 0 && (
          <section className="surface-card p-10 text-center">
            <p className="text-lg font-semibold">No hay juegos para mostrar</p>
            <p className="muted-copy mt-2">Probá con otros filtros o cambiá la búsqueda.</p>
          </section>
        )}

        {!cargando && !error && totalPaginas > 1 && <div className="mt-6 flex items-center justify-center gap-4">
          <button
            className="button-secondary"
            disabled={pagina === 1}
            onClick={() => setPagina(pagina - 1)}
          >
            Anterior
          </button>

          <span>{pagina}</span>

          <button
            className="button-secondary"
            disabled={pagina === totalPaginas}
            onClick={() => setPagina(pagina + 1)}
          >
            Siguiente
          </button>
        </div>}

        {isOn && (
          <PanelFavoritos 
            toggle={toggle}
          />
        )}
      </main>
    </>
  )
}

export default Videojuegos