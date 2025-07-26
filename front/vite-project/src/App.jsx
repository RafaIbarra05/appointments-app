import Header from './components/Header/Header.jsx'
import NavBar from './components/NavBar/NavBar.jsx'
import Home from './viewss/Home/Home.jsx'
import MisTurnos from './viewss/MisTurnos/MisTurnos.jsx'
import './App.css'

function App() {

  console.log("App renderizada")

  return (
    <>
    <Header/>  
{/*     <NavBar/> */}
 <Home/>
{/* <MisTurnos/> */}
    </>
  )
}

export default App
