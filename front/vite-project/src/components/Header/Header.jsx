import styles from "./Header.module.css"
import CreateUser from "../../viewss/Register/Register";
import {useState} from "react"



const Header = ()=> {
const [showRegister, setShowRegister] = useState(false);
return (
    <header class = "">
        <h1 >Consultorio Odontológico Central</h1>
        <div>
            <button class = ""
              onClick={() => setShowRegister(true)} >REGISTRARSE</button>
        </div>

         {showRegister && (
        <div className={styles.modalBackdrop}>
          <div className={styles.modalContent}>
            <CreateUser onSuccess={() => setShowRegister(false)} />
            <button onClick={() => setShowRegister(false)}>Cerrar</button>
          </div>
        </div>
      )}


    </header>

)

}




export default Header;