import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";

const CrearTurno = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    date: "",
    time: "",

  });

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

    useEffect(() => {
  }, [user]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.date || !form.time) {
      setError("Por favor completa todos los campos.");
      return;
    }

    const selectedDateTime = new Date(`${form.date}T${form.time}`);
    if (selectedDateTime < new Date()) {
      setError("No puedes crear un turno en el pasado.");
      return;
    }



const newAppointment = {
...form,
  userId: user.id,
};
    try {
      console.log("📤 Enviando turno con userId:", user?.id);
      if (!user || !user.id) {
  navigate("/login");
  return;
}

     await axios.post("http://localhost:3000/appointments/schedule", newAppointment ,{headers:{userid:String(user.id)}});

    
      setSuccess("Turno creado correctamente.");
      setError("");
      setForm({ date: "", time: "",  userId: "" });
      setTimeout(() => navigate("/turnos"), 1000);
    } catch (err) {
      setError("Error al crear turno.");
      console.error("Error:", err);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-8 bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Crear Turno</h2>

      {success && <p className="text-green-600">{success}</p>}
      {error && <p className="text-red-600">{error}</p>}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-4">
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
