import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import TurnoCard from "./TurnoCard";

const MisTurnos = () => {
  const [turnos, setTurnos] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { user , turnoActualizado, setTurnoActualizado } = useContext(AuthContext);

  useEffect(() => {
     if (!user) {
    console.log("user no disponible aún");
    return;
  }
  console.log("user:", user);
    const fetchTurnos = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/appointments?_=${Date.now()}`,{headers:{userid:String(user.id)}});
        const turnosUsuario = res.data.data;
        setTurnos(turnosUsuario);
      } catch (error) {
        console.error("Error al obtener turnos:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchTurnos();
     return () => setTurnoActualizado(false);
  }, [user, turnoActualizado,setTurnoActualizado]);
  
  
  const handleCardClick = (id) => {
    navigate(`/turno/${id}`); 
  };

  if (loading) {
    return <p className="text-center mt-10 text-lg">Cargando turnos...</p>;
  }

  return (
    <div className="max-w-4xl mx-auto mt-8 px-4">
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
            <TurnoCard key={turno.id} turno={turno} onClick={handleCardClick}/>
          ))}
        </div>
      )}
    </div>
  );
};

export default MisTurnos;
