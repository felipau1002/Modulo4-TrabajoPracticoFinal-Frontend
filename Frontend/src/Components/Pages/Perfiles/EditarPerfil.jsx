import { useForm } from "react-hook-form"
import { useNavigate, useParams } from "react-router"
import { useEffect, useState } from "react"
import { usePerfilesContext } from "../../../contexts/PerfilesContext.jsx";


const EditarPerfil = () => {

  const [cargando, setCargando] = useState(false)
  const [error , setError ] = useState('')
  const { register, handleSubmit, reset, formState: { errors } } = useForm()
  const { obtenerPerfilPorId, editarPerfil } = usePerfilesContext()
  const navigate = useNavigate()
  const { id } = useParams()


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
    <div>
      <h1>Editar</h1>

      {error && <p>{error}</p>}

      {cargando && (
        <p>
          Guardando perfil...
        </p>
      )}

      <button
        onClick={() => navigate('/profiles')}
      >
        <span>←</span> Volver
      </button>      

      {!cargando && !error && (
        <form onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label>Nombre</label>
            <input
              {...register("nombre", { required: "El nombre es obligatorio", minLength: { value: 3, message: "El nombre debe tener al menos 3 caracteres" }})}
              id="nombre"
              type="texte"
            />
            {errors.nombre && <p>{errors.nombre.message}</p>}
          </div>

          <div>
            <label>Avatar <span>(opcional)</span></label>
            <input
              {...register("avatar", { pattern: { value: /^https?:\/\/.+\.(jpg|jpeg|png|webp|gif)(\?.*)?$/i, message: 'La URL debe ser una imagen JPG, JPEG, PNG, WEBP o GIF' }})}
              id="avatar"
              type="text"
            />
            {errors.avatar && <p>{errors.avatar.message}</p>}
          </div>

          <button type="submit" disabled={cargando}>
            {cargando ? "Editando..." : "Editar perfil"}
          </button>
        </form>
      )}
    </div>
  )
}

export default EditarPerfil