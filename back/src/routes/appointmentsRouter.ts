import {Router} from "express";
import { cancelAppointment, getAppointments, getAppointmentsById, scheduleAppointment } from "../controllers/appointmentsControllers";


const appointmentsRouter = Router();

appointmentsRouter.get("/appointments",getAppointments);
appointmentsRouter.get("/appointments/:id",getAppointmentsById)
appointmentsRouter.post("/appointments/schedule",scheduleAppointment);
appointmentsRouter.put("/appointments/cancel",cancelAppointment);




export default appointmentsRouter;
