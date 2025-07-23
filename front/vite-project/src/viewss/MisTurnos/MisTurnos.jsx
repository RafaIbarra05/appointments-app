import { myAppointments } from "../../helpers/myAppointments"
import { useState } from "react"

const MisTurnos = ()=>{

const [citas,setCitas] = useState(myAppointments)

return (
<>
<div>
    <div>
    <h1>Esta es la vista de mis turnos</h1>
    </div>

    <div>
       {
     citas.length > 0 ? citas.map(turno => {
            return <turno
            key={turno.id}
            id={turno.id}
            date={turno.date}
            time={turno.time}
            status={turno.status}  
              />
        }) : (
            <h1>NO HAY CITAS PARA MOSTAR</h1>
        )
        }
    </div>
</div>


</>
)
}



export default MisTurnos



/* 
{myAppointments.map((turno)=>{return turno })} */