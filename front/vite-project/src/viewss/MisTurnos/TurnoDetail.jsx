import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";

const TurnoDetail = () => {
  const { id } = useParams();
  const { user,setTurnoActualizado } = useContext(AuthContext)
  const navigate = useNavigate();
  const [turno, setTurno] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTurno = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/appointments/${id}?_=${Date.now()}`,{ headers: {
            userid: String(user.id),
          }},);
          setTurno(res.data.data);
      } catch (err) {
        setError("No se pudo obtener el turno", err);
      }
    };

    fetchTurno();
  }, [id,user]);
const [loading, setLoading] = useState(false);
console.log("User ID:", user?.id)
  const cancelarTurno = async () => {
    console.log("Haciendo click");
     setLoading(true);
    try {
     const response = await axios.put(`http://localhost:3000/appointments/cancel/${id}`, null, {
        headers: {
          userid: String(user.id),
        },
      });
      console.log("PUT response:", response.data);
      setTurno((prev) => ({ ...prev, status: "canceled" }));
      setTurnoActualizado(true);
      alert("Turno cancelado correctamente");
      navigate("/turnos");
    } catch (err) {
      alert("Error al cancelar el turno", err);
    }
    finally {
    setLoading(false);
  }
  };
  

  if (error) return <p className="text-red-500 text-xl">{error}</p>;
  if (!turno) return <p className="text-gray-600">Cargando turno...</p>;

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 rounded-lg shadow-lg bg-white border">
      <h2 className="text-2xl font-bold mb-4 text-cyan-800">Detalle del Turno</h2>

     <p><span className="font-semibold">Fecha:</span> {new Date(turno.date).toLocaleDateString("es-AR")}</p>
<p><span className="font-semibold">Hora:</span> {turno.time.slice(0, 5)}</p>
<p><span className="font-semibold">Estado:</span> {turno.status}</p>

  {turno.status?.toLowerCase() === "active" && (
        <button
          onClick={cancelarTurno}
          disabled={loading}
  className={`mt-6 px-4 py-2 rounded text-white ${
    loading ? "bg-gray-400 cursor-not-allowed" : "bg-red-600 hover:bg-red-700"
  }`}
        >
           {loading ? "Cancelando..." : "Cancelar Turno"}
        </button>
      )}
    </div>
  );
};

export default TurnoDetail;
