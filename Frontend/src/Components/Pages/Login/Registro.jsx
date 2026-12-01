import { useForm } from "react-hook-form"
import { useNavigate } from "react-router"
import { useState } from "react"
import { useAuthContext } from "../../../contexts/AuthContext.jsx"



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
    } catch {
      setError('Error al registrar usuario')
    } finally {
      setCargando(false)
    }
  }



  return (
    <main className="page-shell flex items-center justify-center">
      <section className="surface-card w-full max-w-md p-6 sm:p-8">
      <p className="page-eyebrow">GameShelf · Nueva cuenta</p>
      <h1 className="page-heading mb-6">Crear cuenta</h1>
            
      {error && <p className="status-message mb-4 text-app-danger">{error}</p>}

      {!cargando && !error && ( 
        <div>
          <form className="form-panel" onSubmit={handleSubmit(onSubmit)}>
            <label>Nombre
              <input
                {...register('nombre', { required: 'El nombre es obligatorio', minLength: { value: 3, message: "El nombre debe tener al menos 3 caracteres" }})}
                id="nombre"
                type="text"
                placeholder="Tu nombre"
              />
              {errors.nombre && <p className="field-error">{errors.nombre.message}</p>}
            </label>

            <label>Email
              <input
                {...register('email', { required: 'El email es obligatorio', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Ingresá un email válido' }})}
                id="email"
                type="email"
                placeholder="tu@email.com"
              />
              {errors.email && <p className="field-error">{errors.email.message}</p>}
            </label>

            <label>Contraseña
              <input
                {...register('contraseña', { required: 'La contraseña es obligatoria', minLength: { value: 5, message: "La contraseña debe tener al menos 5 caracteres" }})}
                id="contraseña"
                type="password"
                placeholder="Al menos 5 caracteres"
              />
              {errors.contraseña && <p className="field-error">{errors.contraseña.message}</p>}
            </label>

            <button className="button-primary w-full" type="submit" disabled={cargando}>
              {cargando ? "Ingresando..." : "Registrarse"}
            </button>
          </form>

          <p className="mt-5 text-center text-app-muted">
            ¿Ya tenés un usuario?{" "}
            <button className="font-semibold text-app-secondary" onClick={() => navigate('/login')}>Iniciar sesión</button>
          </p>
        </div>
      )}             
      </section>
    </main>
  )
}

export default Registro