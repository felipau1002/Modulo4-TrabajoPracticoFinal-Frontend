import { useForm } from "react-hook-form"
import { useNavigate } from "react-router"
import { useState } from "react"
import { useAuthContext } from "../../../contexts/authContext.jsx"



const Registro = () => {
  
  const [cargando, setCargando] = useState(false)
  const [error , setError ] = useState('')
  const { register, handleSubmit, formState: {errors} } = useForm()
  const { registrarse, setUserToken } = useAuthContext()
  const navigate = useNavigate();


  const onSubmit = async (data) => {
    setCargando(true)
    setError(null)
    try {
      const respuesta = await registrarse(data)
      setUserToken(respuesta.token)
      navigate('/profiles')
    } catch (error) {
      setError('Error al registrar usuario')
    } finally {
      setCargando(false)
    }
  }



  return (
    <div>
      <h1>Registrarse</h1>
            
      {error && <p>{error}</p>}

      {!cargando && !error && ( 
        <div>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div>
              <label>Nombre</label>
              <input
                {...register('nombre', { required: 'El nombre es obligatorio', minLength: { value: 3, message: "El nombre debe tener al menos 3 caracteres" }})}
                id="nombre"
                type="texte"
              />
              {errors.nombre && <p>{errors.nombre.message}</p>}
            </div>

            <div>
              <label>Email</label>
              <input
                {...register('email', { required: 'El email es obligatorio', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Ingresá un email válido' }})}
                id="email"
                type="email"
              />
              {errors.email && <p>{errors.email.message}</p>}
            </div>

            <div>
              <label>Contraseña</label>
              <input
                {...register('contraseña', { required: 'La contraseña es obligatoria', minLength: { value: 5, message: "La contraseña debe tener al menos 5 caracteres" }})}
                id="contraseña"
                type="text"
              />
              {errors.contraseña && <p>{errors.contraseña.message}</p>}
            </div>

            <button type="submit" disabled={cargando}>
              {cargando ? "Ingresando..." : "Registrarse"}
            </button>
          </form>

          <p>
            Ya tenes un usuario?
            <button onClick={() => navigate('/login')}>Iniciar sesion</button>
          </p>
        </div>
      )}             
    </div>
  )
}

export default Registro