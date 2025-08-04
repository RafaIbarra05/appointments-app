import { Routes, Route } from "react-router-dom";
import NavBar from './viewss/NavBar/NavBar.jsx'
import Home from './viewss/Home/Home.jsx'
import Register from "./viewss/Register/Register.jsx"
import Login from "./viewss/Login/Login.jsx"
import MisTurnos from './viewss/MisTurnos/MisTurnos.jsx'
import CrearTurno from './viewss/CrearTurno/CrearTurno.jsx'
import TurnoDetail from './viewss/MisTurnos/TurnoDetail.jsx';
import './App.css'

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/turnos" element={<MisTurnos />} />
        <Route path="/crear-turno" element={<CrearTurno />} />
        <Route path="/turno/:id" element={<TurnoDetail />} />
      </Routes>
    </>
  )
}

export default App
