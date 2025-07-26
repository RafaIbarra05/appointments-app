import { useState } from "react";
import axios from "axios";

const CreateUser = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    name: "",
    birthdate: "",
    email: "",
    nDni: "",
    username: "",
    password: ""
  });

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

    try {
      // Ajustá la URL a tu endpoint real
      const response = await axios.post("http://localhost:3000/users", formData);

      setSuccess("Usuario creado correctamente");
      setFormData({
        name: "",
        birthdate: "",
        email: "",
        nDni: "",
        username: "",
        password: ""
      });

      if (onSuccess) onSuccess(); // Por si querés cerrar el modal o actualizar lista
    } catch (err) {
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

      <input
        type="date"
        name="birthdate"
        placeholder="Fecha de nacimiento"
        value={formData.birthdate}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Correo electrónico"
        value={formData.email}
        onChange={handleChange}
      />

      <input
        type="text"
        name="nDni"
        placeholder="DNI"
        value={formData.nDni}
        onChange={handleChange}
      />

      <input
        type="text"
        name="username"
        placeholder="Usuario"
        value={formData.username}
        onChange={handleChange}
      />

      <input
        type="password"
        name="password"
        placeholder="Contraseña"
        value={formData.password}
        onChange={handleChange}
      />

      <button type="submit">Crear</button>

      {success && <p>{success}</p>}
      {error && <p>{error}</p>}
    </form>
  );
};

export default CreateUser;
