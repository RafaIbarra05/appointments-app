import { Link } from "react-router-dom";

const NavBar = () => {

    return(
    <>   
 <nav className="bg-cyan-950 text-white p-12 flex gap-12">
      <Link to="/" className="hover:underline">Home</Link>
      <Link to="/register" className="hover:underline">Registro</Link>
      <Link to="/login" className="hover:underline">Login</Link>
      <Link to="/turnos" className="hover:underline">Mis Turnos</Link>
    </nav>
    </>
       
    )
}


export default NavBar;