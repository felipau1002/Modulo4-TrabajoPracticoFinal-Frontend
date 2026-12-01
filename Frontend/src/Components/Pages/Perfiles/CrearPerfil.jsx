import { useForm } from "react-hook-form"
import { useNavigate } from "react-router"
import { useState } from "react"
import { usePerfilesContext } from "../../../contexts/PerfilesContext.jsx"


const CrearPerfil = () => {

  const [cargando, setCargando] = useState(null)
  const [error, setError] = useState("")

  const { register, handleSubmit, formState: { errors } } = useForm()
  const { crearPerfil } = usePerfilesContext()

  const navigate = useNavigate()
  

  const onSubmit = async (data) => {
    setCargando(true)
    setError(null)
    try {
      await crearPerfil(data)
      navigate("/profiles")
    } catch {
      setError("Error al crear perfil")
    } finally {
      setCargando(false)
    }
  }

  return (
    <main className="page-shell mx-auto max-w-2xl">
      <p className="page-eyebrow">Configuración de cuenta / Nuevo jugador</p>
      <h1 className="page-heading mb-2">Agregar perfil</h1>
      <p className="page-copy mb-6">Personalizá un espacio para llevar una colección independiente.</p>

      {error && <p className="status-message mb-4 text-app-danger">{error}</p>}

      {cargando && (
        <p className="status-message">
          Guardando perfil...
        </p>
      )}

      <button
        className="button-quiet mb-5"
        onClick={() => navigate("/profiles")}
      >
        <span aria-hidden="true">←</span> Volver a perfiles
      </button>      

      {!cargando && !error && (
        <form className="form-panel" onSubmit={handleSubmit(onSubmit)}>
          <label>Nombre del perfil
            <input
              {...register("nombre", { required: "El nombre es obligatorio", minLength: { value: 3, message: "El nombre debe tener al menos 3 caracteres" }})}
              id="nombre"
              type="text"
              placeholder="Ej. Alex, PlayerOne..."
            />
            {errors.nombre && <p className="field-error">{errors.nombre.message}</p>}
          </label>

          <label>Clasificacion
            <select
              {...register("clasificacionEdad", { required: "Tenes que elegir una opcion" })}
              id="clasificacionEdad"
            >
              <option value="">Seleccionar opcion</option>
              <option value="infantil">Niños</option>
              <option value="adolescente">Adolescentes</option>
              <option value="adulto">Adultos</option>
            </select>
            {errors.clasificacionEdad && <p className="field-error">{errors.clasificacionEdad.message}</p>}
          </label>

          <label>URL del avatar <span className="font-normal text-app-muted">(opcional)</span>
            <input
              {...register("avatar", { pattern: { value: /^https?:\/\/.+\.(jpg|jpeg|png|webp|gif)(\?.*)?$/i, message: 'La URL debe ser una imagen JPG, JPEG, PNG, WEBP o GIF' }})}
              id="avatar"
              type="text"
              placeholder="https://ejemplo.com/avatar.jpg"
            />
            {errors.avatar && <p className="field-error">{errors.avatar.message}</p>}
          </label>

          <button className="button-primary justify-self-end" type="submit" disabled={cargando}>
            {cargando ? "Creando..." : "Crear perfil"}
          </button>
        </form>
      )}
    </main>
  )
}

export default CrearPerfil