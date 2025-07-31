import { Link } from "react-router-dom";

const NavBar = () => {

    return(
    <>   
 <nav className="bg-cyan-800 text-white text-3xl font-bold flex p-12 gap-12">
    <div className="flex justify-start items-center max-w-7xl mx-auto">
    Centro Integral salud bucal</div>
  <div classname="flex gap-10 text-x"> 
      <Link to="/" className="hover:text-cyan-500">Home</Link>
      <Link to="/register" className="hover:text-cyan-500">Registro</Link>
      <Link to="/login" className="hover:text-cyan-500">Login</Link>
      <Link to="/turnos" className="hover:text-cyan-500">Mis Turnos</Link>
  </div>
    </nav>
    </>
       
    )
}


export default NavBar;