import { useContext, useState } from "react";
import axios from "axios";
import { validateRegister } from "../../helpers/validateRegister.js"
import { useNavigate, Link } from "react-router-dom";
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
     alert("Revisá los campos del formulario")
      return;
    }


    try {
      const response = await axios.post("http://localhost:3000/users/register", formData);
    setSuccess("✔ Usuario registrado con exito", response);

    const res = await axios.get("http://localhost:3000/users");
    const usuarios = res.data.data;

    const userCreado = usuarios.find(u => u.email === formData.email);

          if (!userCreado) {
      setError("Usuario registrado, pero no se pudo identificar.");
      return;
    }

      
  const SESSION_DURATION_MS = 60 * 60 * 1000; // 1 hora
  const expiresAt = Date.now() + SESSION_DURATION_MS;

  const userWithExpiry = {
    ...userCreado, expiresAt, 
  };

  login(userWithExpiry); // ✅ Solo esta llamada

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

  

      if (onSuccess) onSuccess();
      navigate("/"); 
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

  <p className="text-center text-sm mt-6 text-gray-600">
  ¿Ya tienes cuenta?{" "}
  <Link
    to="/login"
    className="text-cyan-700 hover:text-cyan-900 font-semibold"
  >
    Iniciá sesión
  </Link>
</p>

</form>

  );
};

export default RegisterUser;
