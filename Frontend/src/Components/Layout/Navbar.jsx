import { useFavoritosContext } from "../../contexts/FavoritosContext.jsx"

const Navbar = ({ busqueda, setBusqueda, setPagina, toggle }) => {

  const { totalFavoritos } = useFavoritosContext()

  return (
    <nav className="site-header">
      <a className="brand-mark" href="/games" aria-label="GameShelf, ir a mi colección">◈ GameShelf</a>

      <input
        type="text"
        placeholder="Buscar juegos..."
        value={busqueda}
        onChange={(evento) => {
          setBusqueda(evento.target.value)
          setPagina(1)      
        }}
        aria-label="Buscar juegos"
        className="toolbar-input max-w-xs"
      />

        <button className="button-secondary" onClick={toggle}>
          <span aria-hidden="true" className="text-app-tertiary">♡</span>
          Favoritos <span className="rounded-full bg-app-primary px-2 py-0.5 text-xs text-app-bg">{totalFavoritos}</span>
        </button>
    </nav>
  )
}

export default Navbar
