import { useForm } from "react-hook-form"
import { useNavigate } from "react-router"
import { useState } from "react"
import { useAuthContext } from "../../../contexts/AuthContext.jsx"

const Login = () => {

  const [cargando, setCargando] = useState(false)
  const [error , setError ] = useState('')
  const { register, handleSubmit, formState: {errors} } = useForm()
  const { iniciarSesion, setUserToken } = useAuthContext()
  const navigate = useNavigate();


  const onSubmit = async (data) => {
    setCargando(true)
    setError(null)
    try {
      const respuesta = await iniciarSesion(data)
      setUserToken(respuesta.token)
      navigate('/profiles')
    } catch {
      setError('Error al iniciar sesión')
    } finally {
      setCargando(false)
    }
  }



  return (
    <div>
      <h1>Iniciar sesión</h1>      

      {error && <p>{error}</p>}

      {!cargando && ( 
        <div>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div>
              <label>Email</label>
              <input
                {...register('email')}
                id="email"
                type="email"
              />
              {errors.email && <p>{errors.email.message}</p>}
            </div>

            <div>
              <label>Contraseña</label>
              <input
                {...register('contraseña')}
                id="contraseña"
                type="text"
              />
              {errors.contraseña && <p>{errors.contraseña.message}</p>}
            </div>

            <button type="submit" disabled={cargando}>
              {cargando ? "Ingresando..." : "Iniciar sesión"}
            </button>
          </form>


          <p>
            Todavia no te registraste?
            <button onClick={() => navigate('/register')}>Registrarse</button>
          </p>
        </div>
      )}
    </div>
  )
}

export default Login;