import {Router} from "express";
import { cancelAppointment, getAppointments, getAppointmentsById, scheduleAppointment } from "../controllers/appointmentsControllers";


const appointmentsRouter = Router();

appointmentsRouter.get("/",getAppointments);
appointmentsRouter.get("/:id",getAppointmentsById)
appointmentsRouter.post("/schedule",scheduleAppointment);
appointmentsRouter.put("/cancel",cancelAppointment);




export default appointmentsRouter;
