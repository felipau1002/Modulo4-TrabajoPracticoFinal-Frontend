import { useNavigate } from "react-router"

const HERO_IMAGE = "https://xboxwire.thesourcemediaassets.com/sites/2/2025/11/FY26-Garrison-HolidayIso-1920x1080-1-0bfa14ba6a847fc13a8a-1536x864.jpg"

const Inicio = () => {

  const navigate = useNavigate()

  return (
    <main className="landing-page">
      <header className="landing-header">
        <h1 className="brand-mark">◈ GameShelf</h1>
      </header>

      <section
        className="landing-hero"
        style={{ "--landing-image": `url("${HERO_IMAGE}")` }}
      >
        <div className="landing-content">
          <p className="page-eyebrow">Tu próxima aventura empieza acá</p>
          <h1 className="landing-title">
            Todos tus juegos.
            <br />
            <span>Una sola colección.</span>
          </h1>
          <p className="landing-description">
            Organizá tu backlog, seguí tu progreso y guardá tus favoritos en un espacio hecho para jugar a tu manera.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button className="button-primary landing-cta" onClick={() => navigate('/register')}>Empezar ahora <span aria-hidden="true">→</span></button>
            <button className="button-secondary landing-cta-secondary" onClick={() => navigate('/login')}>Ya tengo una cuenta</button>
          </div>
          <div className="landing-highlights" aria-label="Funciones de GameShelf">
            <span>✦ Tu backlog organizado</span>
            <span>✦ Perfiles personalizados</span>
            <span>✦ Tus favoritos siempre a mano</span>
          </div>
        </div>
        <span className="landing-image-credit">GameShelf · Tu espacio de juego</span>
      </section>
    </main>
  )
}

export default Inicio
