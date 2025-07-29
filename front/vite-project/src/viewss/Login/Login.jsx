import { useState } from "react";
import axios from "axios";
import { validateLogin } from "../../helpers/validateLogin";

const LoginUser = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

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
      setSuccess("Inicio de sesión exitoso");
      setFormErrors({});
      setFormData({ username: "", password: "" });

      if (onSuccess) onSuccess(); // Ej: cerrar modal o redirigir
    } catch (err) {
      setError(
        err?.response?.data?.message || "Error al iniciar sesión"
      );
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Iniciar Sesión</h2>

      <input
        type="text"
        name="username"
        placeholder="Usuario"
        value={formData.username}
        onChange={handleChange}
      />
      {formErrors.username && <p>{formErrors.username}</p>}

      <input
        type="password"
        name="password"
        placeholder="Contraseña"
        value={formData.password}
        onChange={handleChange}
      />
      {formErrors.password && <p>{formErrors.password}</p>}

      <button type="submit">Ingresar</button>

      {success && <p>{success}</p>}
      {error && <p>{error}</p>}
    </form>
  );
};

export default LoginUser;
