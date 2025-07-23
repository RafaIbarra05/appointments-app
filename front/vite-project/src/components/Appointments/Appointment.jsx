function Appointment ({time,date,id,status}) {

    return (
        <div>
           <div>
                <h3>Turno <div id={id}></div></h3>
                <span>{status}</span>
           </div>
           <div>
            <p><strong>Fecha:</strong><span>{date}</span></p>
            <p><strong>Hora:</strong><span>{time}</span></p>
           </div>
        </div>
    )

}



export default Appointment