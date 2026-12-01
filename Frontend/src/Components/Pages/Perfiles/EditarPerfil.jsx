import { useForm } from "react-hook-form"
import { useNavigate, useParams } from "react-router"
import { useEffect, useState } from "react"
import { usePerfilesContext } from "../../../contexts/PerfilesContext.jsx";


const EditarPerfil = () => {

  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState('')

  const { register, handleSubmit, reset, formState: { errors } } = useForm()
  const { obtenerPerfilPorId, editarPerfil } = usePerfilesContext()
  const { id } = useParams()

  const navigate = useNavigate()


  const detallePerfil = async () => {
    setCargando(true)
    setError(null)
    try {
      const datos = await obtenerPerfilPorId(id)
      reset({ nombre: datos.nombre, avatar: datos.avatar })
    } catch {
      setError('Error al obtener el perfil')
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    detallePerfil()
  }, [id])


  const onSubmit = async (data) => {
    setCargando(true)
    setError(null)
    try {
      await editarPerfil(id, data)
      navigate(-1)
    } catch {
      setError('Error al editar el perfil')
    } finally {
      setCargando(false)
    }
  }

  return (
    <main className="page-shell mx-auto max-w-2xl">
      <p className="page-eyebrow">Configuración de cuenta / Perfil</p>
      <h1 className="page-heading mb-2">Editar perfil</h1>
      <p className="page-copy mb-6">Actualizá el nombre o la imagen del jugador.</p>

      {error && <p className="status-message mb-4 text-app-danger">{error}</p>}

      {cargando && (
        <p className="status-message">
          Guardando perfil...
        </p>
      )}

      <button
        className="button-quiet mb-5"
        onClick={() => navigate('/profiles')}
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
            />
            {errors.nombre && <p className="field-error">{errors.nombre.message}</p>}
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
            {cargando ? "Editando..." : "Editar perfil"}
          </button>
        </form>
      )}
    </main>
  )
}

export default EditarPerfil