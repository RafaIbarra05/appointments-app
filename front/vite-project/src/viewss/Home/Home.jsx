import { useNavigate } from "react-router-dom";

const Home = () => {
const navigate = useNavigate();
 
return (
    <>
    <div className="flex flex-col">
      <section
        className="h-210 bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: "url('/backgroundHome.jpg')" }}
      >
        <h1 className="text-cyan-500 text-5xl md:text-6xl font-bold text-center px-4 hover:text-cyan-800 transition duration-400">
          Turnos online, tranquilidad real
        </h1>
      </section>

     
      <section className=" flex flex-col md:flex-row justify-between p-20 m-8">
        <div className="md:w-1/2 mb-6 md:mb-0 flex flex-col justify-center items-start">
          <h2 className="text-white text-5xl md:text-5x1 font-bold m-7">Gestioná tus turnos</h2>
          <h3 className="text-white text-2xl md:text-3xl m-10">
            Registrate o iniciá sesión para ver tus turnos, agregar nuevos o cancelar los que ya no necesitás.
          </h3>
          <button className=" w-56 bg-cyan-600 hover:bg-cyan-900 text-white font-semibold px-5 py-5 mx-auto rounded-3xl transition duration-200"
           onClick={() => navigate("/crear-turno")}>
            Comenzar
          </button>
        </div>
        <div className="md:w-1/2 flex justify-end">
          <img src="/backgroundImg.jpg" alt="Turnos" className="w-full max-w-2xl max-h-200 object-cover rounded-4xl shadow-lg" />
         
        </div>
      </section>
   <footer className="bg-cyan-800 text-white py-6 mt-10">
  <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
    <p className="text-sm text-center md:text-left mb-2 md:mb-0">
      © {new Date().getFullYear()} Consultorio Odontológico Central. Todos los derechos reservados.
    </p>
    <p className="text-base md:text-right font-semibold">

      Atención: Lunes a Viernes de 08:00 hs a 18:00 hs
    </p>
  </div>
</footer>


    </div>

    </>
)
}



export default Home