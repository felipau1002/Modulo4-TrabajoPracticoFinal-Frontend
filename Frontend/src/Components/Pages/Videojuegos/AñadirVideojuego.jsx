import { useForm } from "react-hook-form"
import { useNavigate } from "react-router"
import { useState } from "react"
import { useVideojuegosContext } from "../../../contexts/VideojuegosContext.jsx"


const AgregarVideojuego = () => {

  const [cargando, setCargando] = useState(null)
  const [error, setError] = useState("")

  const { register, handleSubmit, formState: { errors } } = useForm()
  const { agregarVideojuego } = useVideojuegosContext()

  const navigate = useNavigate()


  const onSubmit = async (data) => {
    setCargando(true)
    setError(null)
    try {
      await agregarVideojuego(data)
      navigate("/games")
    } catch {
      setError("Error al añadir juego")
    } finally {
      setCargando(false)
    }
  }

  return (
    <main className="page-shell mx-auto max-w-3xl">
      <p className="page-eyebrow">Biblioteca / Nuevo registro</p>
      <h1 className="page-heading mb-2">Agregar juego</h1>
      <p className="page-copy mb-6">Sumá un título al catálogo para empezar a organizar tu colección.</p>

      {error && <p className="status-message mb-4 text-app-danger">{error}</p>}

      {cargando && (
        <p className="status-message">
          Guardando juego...
        </p>
      )}

      <button
        className="button-quiet mb-5"
        onClick={() => navigate("/games")}
      >
        <span aria-hidden="true">←</span> Volver a mi colección
      </button>      

      {!cargando && !error && (
        <form className="form-panel" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label htmlFor="nombre">Nombre del videojuego</label>
            <input
              {...register("nombre", { required: "El nombre es obligatorio", minLength: { value: 3, message: "El nombre debe tener al menos 3 caracteres" }, maxLength: { value: 90, message: "El nombre no debe tener mas de 90 caracteres"}})}
              id="nombre"
              type="text"
            />
            {errors.nombre && <p className="field-error">{errors.nombre.message}</p>}
          </div>

          <div>
            <label htmlFor="generos">Géneros <span className="font-normal text-app-muted">(el primero es obligatorio)</span></label>
            <input
              {...register("generos.0", { required: "Al menos un genero es obligatorio" })}
              id="generos"
              type="text"
              placeholder="Obligatorio"
            />

            <input
              {...register("generos.1")}
              id="generos"
              type="text"
            />

            <input
              {...register("generos.2")}
              id="generos"
              type="text"
            />

            <input
              {...register("generos.3")}
              id="generos"
              type="text"
            />

            <input
              {...register("generos.4")}
              id="generos"
              type="text"
            />
            {errors.generos && <p className="field-error">{errors.generos.message}</p>}
          </div>

          <div>
            <label htmlFor="plataformas">Plataformas <span className="font-normal text-app-muted">(la primera es obligatoria)</span></label>
            <input
              {...register("plataformas.0", { required: "Al menos una plataforma es obligatoria" })}
              id="plataformas"
              type="text"
              placeholder="Obligatorio"
            />

            <input
              {...register("plataformas.1")}
              id="plataformas"
              type="text"
            />

            <input
              {...register("plataformas.2")}
              id="plataformas"
              type="text"
            />

            <input
              {...register("plataformas.3")}
              id="plataformas"
              type="text"
            />

            <input
              {...register("plataformas.4")}
              id="plataformas"
              type="text"
            />

            <input
              {...register("plataformas.5")}
              id="plataformas"
              type="text"
            />

            <input
              {...register("plataformas.6")}
              id="plataformas"
              type="text"
            />
            {errors.plataformas && <p className="field-error">{errors.plataformas.message}</p>}
          </div>

          <div>
            <label htmlFor="fechaLanzamiento">Fecha de lanzamiento</label>
            <input
              {...register("fechaLanzamiento", { required: "La fecha de lanzamiento es obligatoria" })}
              id="fechaLanzamiento"
              type="date"
            />
            {errors.fechaLanzamiento && <p className="field-error">{errors.fechaLanzamiento.message}</p>}
          </div>

          <div>
            <label htmlFor="ratingEdad">Clasificación por edad</label>
            <select
              {...register("ratingEdad", { required: "El rating es obligatorio" })}
              id="ratingEdad"
            >
              <option value="">Seleccionar opcion</option>
              <option value="Everyone">Apto todo público</option>
              <option value="Everyone 10+">+10</option>
              <option value="Teen">+13</option>
              <option value="Mature">+17</option>
              <option value="Adults Only">+18</option>
              <option value="Clasificacion pendiente">Sin clasificacion</option>
            </select>
            {errors.ratingEdad && <p className="field-error">{errors.ratingEdad.message}</p>}
          </div>

          <div>
            <label htmlFor="descripcion">Descripción</label>
            <textarea
              {...register("descripcion", { required: "La descripcion es obligatoria", minLength: { value: 20, message: "La descripcion debe tener entre 20 y 3000 caracteres" }, maxLength: { value: 3000, message: "La descripcion debe tener entre 20 y 3000 caracteres" }})}
              id="descripcion"
            />
            {errors.descripcion && <p className="field-error">{errors.descripcion.message}</p>}
          </div>

          <div>
            <label htmlFor="imagen">URL de la portada</label>
            <input
              {...register("imagen", { pattern: { value: /^https?:\/\/.+\.(jpg|jpeg|png|webp|gif)(\?.*)?$/i, message: 'La URL debe ser una imagen JPG, JPEG, PNG, WEBP o GIF' }})}
              id="imagen"
              type="url"
              placeholder="https://..."
            />
            {errors.imagen && <p className="field-error">{errors.imagen.message}</p>}
          </div>

          <button className="button-primary justify-self-end" type="submit" disabled={cargando}>
            {cargando ? "Añadiendo..." : "Añadir juego"}
          </button>
        </form>
      )}
    </main>
  )
}

export default AgregarVideojuego