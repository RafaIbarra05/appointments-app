
import HomeImg from "../../assets/ImgHome.jpg"
import { Link } from "react-router-dom";

const Home = () => {
return (
    <>
    <div className="flex flex-col">
      {/* Sección 1: Imagen de fondo con texto */}
      <section
        className="h-210 bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: "url('/backgroundHome.jpg')" }}
      >
        <h1 className="text-white text-5xl md:text-6xl font-bold text-center px-4 hover:text-cyan-500 transition duration-400">
          Bienvenido a la App de Turnos
        </h1>
      </section>

      {/* Sección 2: Imagen a la derecha, texto a la izquierda */}
      <section className=" flex flex-col md:flex-row items-center justify-between p-20 m-8">
        <div className="md:w-1/2 mb-6 md:mb-0">
          <h2 className="text-4xl md:text-5x1 font-bold mb-4">Gestioná tus turnos</h2>
          <p className="text-lg md:text-xl text-gray-700 mb-6">
            Registrate o iniciá sesión para ver tus turnos, agregar nuevos o cancelar los que ya no necesitás.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition duration-200">
            Comenzar
          </button>
        </div>
        <div className="md:w-1/2 flex justify-end">
          <img src="/backgroundImg.jpg" alt="Turnos" className="w-full max-h-200 object-cover rounded-4xl shadow-lg" />
         
        </div>
      </section>
    </div>

    </>
)
}



export default Home