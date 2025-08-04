/* import { useEffect, useState, useContext } from "react";
import axios from "axios";
import TurnoCard from "./TurnoCard";
import { AuthContext } from "../../context/AuthContext";

const MisTurnos = () => {
  const { user } = useContext(AuthContext);
  const [turnos, setTurnos] = useState([]);

  useEffect(() => {
    const fetchTurnos = async () => {
      try {
        const res = await axios.get("http://localhost:3000/appointments");
        const turnosUsuario = res.data.filter(
          (t) => t.userId === user.id
        );
        setTurnos(turnosUsuario);
      } catch (err) {
        console.error("Error al traer turnos:", err);
      }
    };

    if (user?.id) {
      fetchTurnos();
    }
  }, [user]);

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">Mis Turnos</h2>

      <div className="grid gap-4">
        {turnos.length > 0 ? (
          turnos.map((turno) => (
            <TurnoCard key={turno.id} turno={turno} />
          ))
        ) : (
          <p className="text-center text-gray-500">No tenés turnos registrados.</p>
        )}
      </div>
    </div>
  );
};

export default MisTurnos;
 */
import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import TurnoCard from "./TurnoCard";

const MisTurnos = () => {
  const { user } = useContext(AuthContext);
  const [turnos, setTurnos] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
     if (!user) return;
    const fetchTurnos = async () => {
      try {
        const res = await axios.get("http://localhost:3000/appointments");
        const turnosUsuario = res.data.data;
        setTurnos(turnosUsuario);
      } catch (error) {
        console.error("Error al obtener turnos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTurnos();
  }, [user]);

  if (loading) {
    return <p className="text-center mt-10 text-lg">Cargando turnos...</p>;
  }

  return (
    <div className="max-w-4xl mx-auto mt-8 px-4">
      <h1 className="text-2xl font-semibold mb-6">
        Bienvenido {user.id}!
      </h1>

      {turnos.length === 0 ? (
        <div className="text-center mt-12">
          <p className="text-lg mb-4">Aún no tenés turnos programados.</p>
          <button
            onClick={() => navigate("/crear-turno")}
            className="bg-cyan-800 text-white py-2 px-4 rounded hover:bg-cyan-700"
          >
            Crear nuevo turno
          </button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {turnos.map((turno) => (
            <TurnoCard key={turno.id} turno={turno} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MisTurnos;
