import { useFavoritosContext } from "../../contexts/FavoritosContext"


const PanelFavoritos = ({ toggle }) => {

  const { favoritos, totalFavoritos, quitarDeFavoritos } = useFavoritosContext()

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) toggle()
    }}>
      <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="favorites-title">
        <header className="mb-5 flex items-start justify-between gap-4 border-b border-app-border pb-4">
          <div>
            <p className="page-eyebrow">Tu biblioteca</p>
            <h2 className="text-xl font-bold" id="favorites-title">Mis juegos favoritos</h2>
            <p className="muted-copy mt-1">{totalFavoritos} {totalFavoritos === 1 ? "título guardado" : "títulos guardados"}</p>
          </div>
          <button className="button-quiet min-h-0 px-3 py-2" onClick={toggle} aria-label="Cerrar favoritos">×</button>
        </header>

        {favoritos.length > 0 ? (
          <ul className="grid max-h-[60vh] gap-3 overflow-y-auto">
            {favoritos.map((juego) => (
              <li className="flex items-center gap-3 rounded-xl border border-app-border bg-app-surface p-3" key={juego._id}>
                <img src={juego.imagen} alt="" className="h-20 w-14 rounded-md object-cover" />
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-semibold">{juego.nombre}</h3>
                  <p className="mt-1 text-xs text-app-muted">{juego.generos?.slice(0, 2).join(" · ") || "Videojuego"}</p>
                </div>
                <button className="button-quiet button-remove-favorite px-3" onClick={() => quitarDeFavoritos(juego._id)} aria-label={`Quitar ${juego.nombre} de favoritos`}>Quitar</button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="status-message py-8 text-center">
            <p className="text-lg">♡</p>
            <p className="mt-2 font-semibold">Todavía no guardaste juegos</p>
            <p className="muted-copy mt-1">Los títulos que marques como favoritos aparecerán acá.</p>
          </div>
        )}
      </section>
    </div>
  )
}

export default PanelFavoritos