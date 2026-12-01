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
    <main className="page-shell flex items-center justify-center">
      <section className="surface-card w-full max-w-md p-6 sm:p-8">
      <p className="page-eyebrow">GameShelf · Tu espacio de juego</p>
      <h1 className="page-heading mb-6">Iniciar sesión</h1>

      {error && <p className="status-message mb-4 text-app-danger">{error}</p>}

      {!cargando && ( 
        <div>
          <form className="form-panel" onSubmit={handleSubmit(onSubmit)}>
            <label>
              Email
              <input
                {...register('email')}
                id="email"
                type="email"
                placeholder="tu@email.com"
              />
              {errors.email && <p className="field-error">{errors.email.message}</p>}
            </label>

            <label>
              Contraseña
              <input
                {...register('contraseña')}
                id="contraseña"
                type="password"
                placeholder="Tu contraseña"
              />
              {errors.contraseña && <p className="field-error">{errors.contraseña.message}</p>}
            </label>

            <button className="button-primary w-full" type="submit" disabled={cargando}>
              {cargando ? "Ingresando..." : "Iniciar sesión"}
            </button>
          </form>


          <p className="mt-5 text-center text-app-muted">
            ¿Todavía no te registraste?{" "}
            <button className="font-semibold text-app-secondary" onClick={() => navigate('/register')}>Registrarse</button>
          </p>
        </div>
      )}
      </section>
    </main>
  )
}

export default Login;