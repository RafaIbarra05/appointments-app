import { myAppointments } from "../helpers/myAppointments"
import { useState } from "react"

const MisTurnos = ()=>{

const [turnos,setTurnos] = useState(myAppointments)

return (
<>

    <h1>Esta es la vista de mis turnos</h1>

    <div>
        {myAppointments.map((turno)=>{return turno })}
    </div>

</>
)
}



export default MisTurnos