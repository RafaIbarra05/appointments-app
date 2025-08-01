import { useContext, useState } from "react";
import axios from "axios";
import { validateRegister } from "../../helpers/validateRegister.js"
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext.jsx";

const RegisterUser = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    name: "",
    birthdate: "",
    email: "",
    nDni: "",
    username: "",
    password: ""
  });
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const [formErrors, setFormErrors] = useState({});
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const errors = validateRegister(formData);
    setFormErrors(errors);

    if (Object.keys(errors).length > 0) {
      return; // Si hay errores, no seguimos con el submit
    }

    try {
 
      const response = await axios.post("http://localhost:3000/users/register", formData);
      console.log("Usuario creado:", response.data);

      setSuccess("Usuario creado correctamente");
      setFormData({
        name: "",
        birthdate: "",
        email: "",
        nDni: "",
        username: "",
        password: ""
      });
          setFormErrors({});

         login(response.data.user);

      if (onSuccess) onSuccess();
      navigate("/"); // Por si querés cerrar el modal o actualizar lista
    } catch {
      setError("Error al crear usuario");
    }
  };

  return (
    <form
  onSubmit={handleSubmit}
  className="bg-white shadow-md rounded-lg px-8 pt-6 pb-8 mb-4 w-full max-w-md mx-auto mt-24"
>
  <h2 className="text-2xl font-bold text-center mb-6 text-cyan-800">Crear Usuario</h2>

  <div className="mb-4">
    <input
      type="text"
      name="name"
      placeholder="Nombre"
      value={formData.name}
      onChange={handleChange}
      className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
    />
    {formErrors.name && (
      <p className="text-red-500 text-sm mt-1">{formErrors.name}</p>
    )}
  </div>

  <div className="mb-4">
    <input
      type="date"
      name="birthdate"
      placeholder="Fecha de nacimiento"
      value={formData.birthdate}
      onChange={handleChange}
      className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
    />
    {formErrors.birthdate && (
      <p className="text-red-500 text-sm mt-1">{formErrors.birthdate}</p>
    )}
  </div>

  <div className="mb-4">
    <input
      type="email"
      name="email"
      placeholder="Correo electrónico"
      value={formData.email}
      onChange={handleChange}
      className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
    />
    {formErrors.email && (
      <p className="text-red-500 text-sm mt-1">{formErrors.email}</p>
    )}
  </div>

  <div className="mb-4">
    <input
      type="text"
      name="nDni"
      placeholder="DNI"
      value={formData.nDni}
      onChange={handleChange}
      className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
    />
    {formErrors.nDni && (
      <p className="text-red-500 text-sm mt-1">{formErrors.nDni}</p>
    )}
  </div>

  <div className="mb-4">
    <input
      type="text"
      name="username"
      placeholder="Usuario"
      value={formData.username}
      onChange={handleChange}
      className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
    />
    {formErrors.username && (
      <p className="text-red-500 text-sm mt-1">{formErrors.username}</p>
    )}
  </div>

  <div className="mb-6">
    <input
      type="password"
      name="password"
      placeholder="Contraseña"
      value={formData.password}
      onChange={handleChange}
      className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
    />
    {formErrors.password && (
      <p className="text-red-500 text-sm mt-1">{formErrors.password}</p>
    )}
  </div>

  <button
    type="submit"
    className="bg-cyan-700 hover:bg-cyan-900 text-white font-bold py-3 px-6 rounded w-full transition duration-200"
  >
    Crear
  </button>

  {success && <p className="text-green-600 text-center mt-4">{success}</p>}
  {error && <p className="text-red-600 text-center mt-4">{error}</p>}
</form>

  );
};

export default RegisterUser;
