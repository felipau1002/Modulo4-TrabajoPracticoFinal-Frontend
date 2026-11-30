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
  const { rol } = usePerfilesContext()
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


  useEffect(() => {
    const params = {}
    if(busqueda) params.busqueda = busqueda
    if(fechaLanzamiento) params.fechaLanzamiento = fechaLanzamiento
    if(ratingEdad) params.ratingEdad = ratingEdad
    if(pagina) params.pagina = pagina

    setSearchParams(params)
  }, [pagina, fechaLanzamiento, ratingEdad, busqueda])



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


      <main>
        <section>

          <p>Juegos</p>

          <button
            onClick={() => handleCambiarPerfil()}
          >
            Cambiar de perfil
          </button>

          {rol === 'admin' && (
            <button
              onClick={() => navigate("/games/add")}
            >
              <span>+</span> Agregar juego
            </button>
          )}

          <select value={fechaLanzamiento} onChange={(e) => {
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

          <select value={ratingEdad} onChange={(e) => {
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
        </section>

        {cargando && (
          <div>
            Cargando juegos...
          </div>
        )}
        {error && (
          <div>
            <p>{error}</p>
            <button
              onClick={() => navigate('/games')}
            >
              Reintentar
            </button>
          </div>
        )}
        {!cargando && !error && juegos.length > 0 && <SeccionTarjetas juegos={juegos} />}
        {!cargando && !error && juegos.length === 0 && (
          <section>
            <p>No hay juegos que mostrar</p>
          </section>
        )}

        <div>
          <button
            disabled={pagina === 1}
            onClick={() => setPagina(pagina - 1)}
          >
            Anterior
          </button>

          <span>{pagina}</span>

          <button
            disabled={pagina === totalPaginas}
            onClick={() => setPagina(pagina + 1)}
          >
            Siguiente
          </button>
        </div>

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