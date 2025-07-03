import { Request, Response } from "express";


export const getAppointments = (req:Request,res:Response) =>{
    res.send("Obtener listado de todos los turnos")
}
export const getAppointmentsById = (req:Request,res:Response) =>{
   const {id} = req.params;
    res.send(`Obtener detalle del turno con el id ${id}`)
}
export const scheduleAppointment = (req:Request,res:Response) =>{
    res.send("Crear un nuevo turno")
}
export const cancelAppointment = (req:Request,res:Response) =>{
    res.send("Cancelar el siguiente turno...")
}