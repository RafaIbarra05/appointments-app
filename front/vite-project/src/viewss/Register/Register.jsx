import { useState } from "react";
import axios from "axios";
import { validateRegister } from "../helpers/validateRegister"

const RegisterUser = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    name: "",
    birthdate: "",
    email: "",
    nDni: "",
    username: "",
    password: ""
  });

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
      // Ajustá la URL a tu endpoint real
      const response = await axios.post("http://localhost:3000/users", formData);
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

      if (onSuccess) onSuccess(); // Por si querés cerrar el modal o actualizar lista
    } catch {
      setError("Error al crear usuario");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Crear Usuario</h2>

      <input
        type="text"
        name="name"
        placeholder="Nombre"
        value={formData.name}
        onChange={handleChange}
      />
   {formErrors.name && <p>{formErrors.name}</p>}
      <input
        type="date"
        name="birthdate"
        placeholder="Fecha de nacimiento"
        value={formData.birthdate}
        onChange={handleChange}
      />
 {formErrors.birthdate && <p>{formErrors.birthdate}</p>}

      <input
        type="email"
        name="email"
        placeholder="Correo electrónico"
        value={formData.email}
        onChange={handleChange}
      />
   {formErrors.email && <p>{formErrors.email}</p>}
      <input
        type="text"
        name="nDni"
        placeholder="DNI"
        value={formData.nDni}
        onChange={handleChange}
      />
 {formErrors.nDni && <p>{formErrors.nDni}</p>}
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

      <button type="submit">Crear</button>

      {success && <p>{success}</p>}
      {error && <p>{error}</p>}
    </form>
  );
};

export default RegisterUser;
