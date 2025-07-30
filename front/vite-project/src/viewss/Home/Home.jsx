
import HomeImg from "../../assets/ImgHome.jpg"
import { Link } from "react-router-dom";

const Home = () => {
return (
    <>
    <section className="min-h-screen bg-gray-200 flex flex-col justify-center items-center text-center p-6">
      <h1 className="text-5xl font-bold text-cyan-800 mb-4">Bienvenido a Turnos App</h1>
      <p className="text-lg text-gray-700 mb-6 max-w-xl">
        Gestioná tus turnos de forma rápida, sencilla y segura.
      </p>
      <div className="flex gap-4">
        <Link
          to="/register"
          className="bg-cyan-700 text-white px-6 py-2 rounded-xl hover:bg-cyan-950 transition"
        >
          Registrarse
        </Link>
        <Link
          to="/login"
          className="bg-gray-300 text-cyan-950 px-6 py-2 rounded-xl hover:bg-gray-400 transition"
        >
          Iniciar Sesión
        </Link>
      </div>
    </section>

    </>
)
}



export default Home