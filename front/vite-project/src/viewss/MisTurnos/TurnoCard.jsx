const TurnoCard = ({ turno, onClick }) => {
   const isCanceled = turno.status?.toLowerCase().includes("cancel");

 

  return (
   <div
      onClick={() => onClick(turno.id)}
      className={`relative p-6 rounded-xl shadow-md cursor-pointer transition-transform duration-200 border-2
        ${isCanceled ? "border-red-400 bg-red-50 text-red-700 opacity-70" : "border-cyan-700 bg-white text-gray-800 hover:shadow-lg hover:-translate-y-1"}`}
    >
      
      <div className="absolute top-3 right-3 text-lg">
        {isCanceled ? "❌" : "📅"}
      </div>

      <h3 className="text-xl font-bold mb-1">
        {isCanceled ? "Turno cancelado" : "Turno reservado"}
      </h3>
     
      <p className="text-sm">
        {isCanceled
          ? "Este turno fue cancelado. Podés verlo en el detalle."
          : "Click para ver los detalles del turno."}
      </p>
    </div>
  );
};

export default TurnoCard;
