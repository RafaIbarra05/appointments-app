// src/viewss/Turnos/TurnoCard.jsx
import { useNavigate } from "react-router-dom";

const TurnoCard = ({ turno }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/turno/${turno.id}`);
  };

  return (
    <div
      onClick={handleClick}
      className="cursor-pointer border border-gray-300 rounded-xl p-4 shadow-md hover:shadow-lg transition duration-300 flex justify-between items-center"
    >
      <div>
        <p className="text-lg font-semibold">📅 {turno.date}</p>
        <p className="text-md">🕒 {turno.time}</p>
      </div>
      <span
        className={`px-3 py-1 rounded-full text-sm font-bold ${
          turno.status === "Active"
            ? "bg-green-100 text-green-700"
            : "bg-red-100 text-red-700"
        }`}
      >
        {turno.status}
      </span>
    </div>
  );
};

export default TurnoCard;
