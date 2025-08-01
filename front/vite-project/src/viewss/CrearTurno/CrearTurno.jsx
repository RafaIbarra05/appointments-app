import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";

const CrearTurno = () => {
  const { user } = useContext(AuthContext); // 👈 de acá sacamos userId
  const navigate = useNavigate();

  const [form, setForm] = useState({
    date: "",
    time: "",
    status: "Active",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newAppointment = {
      ...form,
      userId: user.id, // 👈 asumimos que el usuario logueado tiene su ID en contexto
    };

    try {
      await axios.post("http://localhost:3000/appointments/schedule", newAppointment);
      navigate("/turnos"); // 👈 redirigir a MisTurnos
    } catch (err) {
      console.error("Error al crear turno:", err);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-8 bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Crear Turno</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label>
          Fecha:
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            required
          />
        </label>

        <label>
          Hora:
          <input
            type="time"
            name="time"
            value={form.time}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            required
          />
        </label>

        <label>
          Estado:
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="border p-2 rounded w-full"
          >
            <option value="Active">Activo</option>
            <option value="Cancelled">Cancelado</option>
          </select>
        </label>

        <button
          type="submit"
          className="bg-cyan-800 text-white py-2 px-4 rounded hover:bg-cyan-700"
        >
          Crear Turno
        </button>
      </form>
    </div>
  );
};

export default CrearTurno;
