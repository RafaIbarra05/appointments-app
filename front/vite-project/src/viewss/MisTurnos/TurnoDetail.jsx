import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const TurnoDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [turno, setTurno] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTurno = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/appointments/${id}`);
        setTurno(res.data);
      } catch (err) {
        setError("No se pudo obtener el turno", err);
      }
    };

    fetchTurno();
  }, [id]);

  const cancelarTurno = async () => {
    try {
      await axios.put(`http://localhost:3000/appointments/cancel/${id}`);
      alert("Turno cancelado correctamente");
      navigate("/turnos");
    } catch (err) {
      alert("Error al cancelar el turno", err);
    }
  };

  if (error) return <p className="text-red-500 text-xl">{error}</p>;
  if (!turno) return <p className="text-gray-600">Cargando turno...</p>;

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 rounded-lg shadow-lg bg-white border">
      <h2 className="text-2xl font-bold mb-4 text-cyan-800">Detalle del Turno</h2>

      <p><span className="font-semibold">Fecha:</span> {new Date(turno.date).toLocaleDateString()}</p>
      <p><span className="font-semibold">Hora:</span> {turno.time}</p>
      <p><span className="font-semibold">Estado:</span> {turno.status}</p>

      {turno.status === "Active" && (
        <button
          onClick={cancelarTurno}
          className="mt-6 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
        >
          Cancelar Turno
        </button>
      )}
    </div>
  );
};

export default TurnoDetail;
