import { useNavigate } from "react-router"

const VideojuegosTarjeta = ({juego}) => {

  const navigate = useNavigate()
  

  return (
    <button onClick={() => navigate(`/games/${juego._id}`)}>
        <img
          src={juego.imagen}
          alt={juego.nombre}
          loading="lazy"
          className="w-40"
        />
      
      <div>
        <h1>
          {juego.nombre}
        </h1>
        <p>{new Date(juego.fechaLanzamiento).getFullYear()}</p>
      </div>
    </button>
  )
}

export default VideojuegosTarjeta