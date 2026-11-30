import { useForm } from "react-hook-form"
import { useNavigate, useParams } from "react-router"
import { useEffect, useState } from "react"
import { useVideojuegosContext } from "../../../contexts/VideojuegosContext.jsx"


const EditarVideojuego = () => {

  const [cargando, setCargando] = useState(null)
  const [error, setError] = useState("")

  const { register, handleSubmit, reset, formState: { errors } } = useForm()
  const { obtenerVideojuegoPorID, editarVideojuego } = useVideojuegosContext()
  const { id } = useParams()

  const navigate = useNavigate()


  const detalleVideojuego = async () => {
      setCargando(true)
      setError(null)
      try {
        const datos = await obtenerVideojuegoPorID(id)
        console.log(datos)
        reset({ nombre: datos.nombre, generos: datos.generos, plataformas: datos.plataformas, fechaLanzamiento: datos.fechaLanzamiento?.slice(0, 10), ratingEdad: datos.ratingEdad, descripcion: datos.descripcion, imagen: datos.imagen })
      } catch (error) {
        setError('Error al obtener el Videojuego')
      } finally {
        setCargando(false)
      }
    }
  
    useEffect(() => {
      detalleVideojuego()
    }, [id])

  const onSubmit = async (data) => {
    setCargando(true)
    setError(null)
    try {
      await editarVideojuego(id, data)
      navigate("/games")
    } catch {
      setError("Error al editar el videojuego")
    } finally {
      setCargando(false)
    }
  }

  return (
    <div>
      <h1>Editar juego</h1>

      {error && <p>{error}</p>}

      {cargando && (
        <p>
          Guardando juego...
        </p>
      )}

      <button
        onClick={() => navigate("/games")}
      >
        <span>←</span> Volver
      </button>      

      {!cargando && !error && (
        <form onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label>Nombre</label>
            <input
              {...register("nombre", { required: "El nombre es obligatorio", minLength: { value: 3, message: "El nombre debe tener al menos 3 caracteres" }, maxLength: { value: 90, message: "El nombre no debe tener mas de 90 caracteres"}})}
              id="nombre"
              type="text"
            />
            {errors.nombre && <p>{errors.nombre.message}</p>}
          </div>

          <div>
            <label>Generos</label>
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
            {errors.generos && <p>{errors.generos.message}</p>}
          </div>

          <div>
            <label>Plataformas</label>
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
            {errors.plataformas && <p>{errors.plataformas.message}</p>}
          </div>

          <div>
            <label>Fecha de lanzamiento</label>
            <input
              {...register("fechaLanzamiento", { required: "La fecha de lanzamiento es obligatoria" })}
              id="fechaLanzamiento"
              type="date"
            />
            {errors.fechaLanzamiento && <p>{errors.fechaLanzamiento.message}</p>}
          </div>

          <div>
            <label>Rating de edad</label>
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

            {errors.ratingEdad && <p>{errors.ratingEdad.message}</p>}
          </div>

          <div>
            <label>Descripcion</label>
            <textarea
              {...register("descripcion", { required: "La descripcion es obligatoria", minLength: { value: 20, message: "La descripcion debe tener entre 20 y 3000 caracteres" }, maxLength: { value: 3000, message: "La descripcion debe tener entre 20 y 3000 caracteres" }})}
              id="descripcion"
            />
            {errors.descripcion && <p>{errors.descripcion.message}</p>}
          </div>

          <div>
            <label>Imagen</label>
            <input
              {...register("imagen", { pattern: { value: /^https?:\/\/.+\.(jpg|jpeg|png|webp|gif)(\?.*)?$/i, message: 'La URL debe ser una imagen JPG, JPEG, PNG, WEBP o GIF' }})}
              id="imagen"
              type="url"
              placeholder="https://..."
            />
            {errors.imagen && <p>{errors.imagen.message}</p>}
          </div>

          <button type="submit" disabled={cargando}>
            {cargando ? "Guardando..." : "Guardar juego"}
          </button>
        </form>
      )}
    </div>
  )
}

export default EditarVideojuego