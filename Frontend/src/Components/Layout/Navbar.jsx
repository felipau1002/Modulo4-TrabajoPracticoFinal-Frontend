

const Navbar = ({ busqueda, setBusqueda, setPagina, toggle }) => {

  return (
    <nav>
      <h1>GameShelf</h1>

      <input
        type="text"
        placeholder="Buscar juegos..."
        value={busqueda}
        onChange={(evento) => {
          setBusqueda(evento.target.value)
          setPagina(1)      
        }}
        className="border border-zinc-950 w-3xs"
      />
    </nav>
  )
}

export default Navbar