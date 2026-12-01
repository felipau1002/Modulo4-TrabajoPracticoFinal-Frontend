import VideojuegosTarjeta from "./VideojuegosTarjeta";


const SeccionTarjetas = ({juegos}) => {

  return (
    <>
      <div className="game-grid">
        {juegos.map((juego) => (
          <VideojuegosTarjeta 
            key={juego._id}
            juego={juego}
          />
        ))}
      </div>
    </>
  )
}

export default SeccionTarjetas