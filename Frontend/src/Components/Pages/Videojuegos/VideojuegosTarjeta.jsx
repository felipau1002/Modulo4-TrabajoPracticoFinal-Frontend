import { useNavigate } from "react-router"

const VideojuegosTarjeta = ({juego}) => {

  const navigate = useNavigate()
  

  return (
    <button className="game-card" onClick={() => navigate(`/games/${juego._id}`)}>
        <img
          src={juego.imagen}
          alt={juego.nombre}
          loading="lazy"
        />
      
      <div className="game-card-info">
        <h2 className="truncate font-semibold">
          {juego.nombre}
        </h2>
        <p className="mt-2 text-xs text-app-muted">{juego.fechaLanzamiento ? new Date(juego.fechaLanzamiento).getFullYear() : "Fecha sin definir"}</p>
      </div>
    </button>
  )
}

export default VideojuegosTarjeta