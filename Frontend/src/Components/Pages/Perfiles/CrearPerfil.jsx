import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { useState } from "react";
import { usePerfilesContext } from "../../../contexts/PerfilesContext.jsx";


const CrearPerfil = () => {

  const [cargando, setCargando] = useState(null);
  const [error, setError] = useState("");
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { crearPerfil } = usePerfilesContext();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    setCargando(true);
    setError(null);
    try {
      await crearPerfil(data);
      navigate("/profiles");
    } catch {
      setError("Error al crear perfil");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div>
      <h1>Crear</h1>

      {error && <p>{error}</p>}

      {cargando && (
        <p>
          Guardando perfil...
        </p>
      )}

      <button
        onClick={() => navigate("/profiles")}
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
            {cargando ? "Creando..." : "Crear perfil"}
          </button>
        </form>
      )}
    </div>
  )
}

export default CrearPerfil;
