import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { Link } from "react-router-dom";
const NavBar = () => {

const { isAuthenticated, logout } = useContext(AuthContext);

    return(
    <>   
    <nav className="bg-cyan-800 text-white text-3xl font-bold flex justify-between items-center p-6 px-12">
      <div className="text-white text-2xl">Centro Integral Salud Bucal</div>

      <div className="flex gap-8 items-center">
        <Link to="/" className="hover:text-cyan-500">Home</Link>

        {!isAuthenticated && (
          <>
            <Link to="/register" className="hover:text-cyan-500">Registro</Link>
            <Link to="/login" className="hover:text-cyan-500">Login</Link>
          </>
        )}

        {isAuthenticated && (
          <>
           <Link to="/crear-turno" className="hover:text-cyan-500">Crear Turno</Link>
            <Link to="/turnos" className="hover:text-cyan-500">Mis Turnos</Link>
            <button
              onClick={logout}
              className="hover:text-cyan-500 text-base border border-white rounded px-3 py-1"
            >
              Cerrar sesión
            </button>
          </>
        )}
      </div>
    </nav>
    </>
       
    )
}


export default NavBar;




{/* <nav className="bg-cyan-800 text-white text-3xl font-bold p-6">
  <div className="flex justify-between items-center max-w-7xl mx-auto w-full"> 

    <div className="text-white">
    Centro Integral Salud Bucal</div>

  <div className="flex gap-12 text-2xl"> 
      <Link to="/" className="hover:text-cyan-500">Home</Link>
      <Link to="/register" className="hover:text-cyan-500">Registro</Link>
      <Link to="/login" className="hover:text-cyan-500">Login</Link>
      <Link to="/turnos" className="hover:text-cyan-500">Mis Turnos</Link>
  </div>
  
  </div>
    </nav> */}