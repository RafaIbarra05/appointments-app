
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
        <h1 className="text-cyan-500 text-5xl md:text-6xl font-bold text-center px-4 hover:text-cyan-800 transition duration-400">
          Bienvenido a la App de Turnos
        </h1>
      </section>

      {/* Sección 2: Imagen a la derecha, texto a la izquierda */}
      <section className=" flex flex-col md:flex-row justify-between p-20 m-8">
        <div className="md:w-1/2 mb-6 md:mb-0 flex flex-col justify-center items-start">
          <h2 className="text-white text-5xl md:text-5x1 font-bold m-7">Gestioná tus turnos</h2>
          <h3 className="text-white text-2xl md:text-3xl m-10">
            Registrate o iniciá sesión para ver tus turnos, agregar nuevos o cancelar los que ya no necesitás.
          </h3>
          <button className=" w-56 bg-cyan-600 hover:bg-cyan-900 text-white font-semibold px-5 py-5 mx-auto rounded-3xl transition duration-200">
            Comenzar
          </button>
        </div>
        <div className="md:w-1/2 flex justify-end">
          <img src="/backgroundImg.jpg" alt="Turnos" className="w-full max-w-2xl max-h-200 object-cover rounded-4xl shadow-lg" />
         
        </div>
      </section>
    </div>

    </>
)
}



export default Home