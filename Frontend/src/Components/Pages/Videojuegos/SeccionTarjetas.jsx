import VideojuegosTarjeta from "./VideojuegosTarjeta";


const SeccionTarjetas = ({juegos}) => {

  return (
    <>
      <div>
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