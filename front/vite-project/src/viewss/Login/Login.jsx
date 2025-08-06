import { useState } from "react";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import axios from "axios";
import { validateLogin } from "../../helpers/validateLogin";
import { useNavigate } from "react-router-dom";

const LoginUser = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [formErrors, setFormErrors] = useState({});
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const errors = validateLogin(formData);
    setFormErrors(errors);

    if (Object.keys(errors).length > 0) return;

    try {
      const res = await axios.post("http://localhost:3000/users/login", formData);
  console.log("Iniciar sesion:", res.data);
  login(res.data.user); 
  console.log("Usuario guardado en contexto:", res.data.user);

 const SESSION_DURATION_MS = 60 * 60 * 1000; // 1 hora
      const expiresAt = Date.now() + SESSION_DURATION_MS;

      const userWithExpiry = {
        ...res.data.user,
        expiresAt,
      };

      // ✅ 3. Guardamos en el contexto y localStorage
      login(userWithExpiry); // ← asegurate de que tu AuthProvider guarde este valor correctamente
      console.log("Usuario guardado en contexto:", userWithExpiry);





      setSuccess("Inicio de sesión exitoso");
      setFormErrors({});
      setFormData({ username: "", password: "" });

      if (onSuccess) onSuccess();
        navigate("/"); 
    } catch (err) {
      setError(
        err?.response?.data?.message || "Error al iniciar sesión"
      );
    }
  };

  return (
   <form
  onSubmit={handleSubmit}
  className="bg-white shadow-md rounded-lg px-8 pt-6 pb-8 mb-4 w-full max-w-md mx-auto mt-24"
>
  <h2 className="text-2xl font-bold text-center mb-6 text-cyan-800">Iniciar Sesión</h2>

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
    Ingresar
  </button>

  {success && <p className="text-green-600 text-center mt-4">{success}</p>}
  {error && <p className="text-red-600 text-center mt-4">{error}</p>}
</form>

  );
};

export default LoginUser;
