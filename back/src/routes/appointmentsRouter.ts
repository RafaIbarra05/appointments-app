import { Request, Response, Router } from "express";
import {
  cancelAppointment,
  getAppointments,
  getAppointmentsById,
  scheduleAppointment,
} from "../controllers/appointmentsControllers";

const appointmentsRouter = Router();

appointmentsRouter.get(
  "/",
  (req: Request, res: Response): Promise<void> => getAppointments(req, res)
);
appointmentsRouter.get(
  "/:id",
  (req: Request, res: Response): Promise<void> => getAppointmentsById(req, res)
);
appointmentsRouter.post(
  "/schedule",
  (req: Request, res: Response): Promise<void> => scheduleAppointment(req, res)
);
appointmentsRouter.put(
  "/cancel/:id",
  (req: Request, res: Response): Promise<void> => cancelAppointment(req, res)
);

export default appointmentsRouter;
