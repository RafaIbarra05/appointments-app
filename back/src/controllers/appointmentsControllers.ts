import { Request, Response } from "express";
import {
  cancelledAppService,
  getAppByIdService,
  getAppService,
  registerAppService,
} from "../services/appointmentService";

export const getAppointments = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const userId = req.user!.id;
    const appointments = await getAppService(userId);
    res.status(200).json({
      mesage: `Obtener listado de todos los turnos`,
      data: await appointments,
    });
  } catch (error) {
    res.status(404).json({
      message: error instanceof Error ? error.message : `Error desconocido`,
    });
  }
};

export const getAppointmentsById = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const AppointmentsById = await getAppByIdService(
      parseInt(req.params.id, 10)
    );

    res.status(200).json({
      message: `Obtener detalle del turno con un id especifico`,
      data: AppointmentsById,
    });
  } catch (error) {
    res.status(404).json({
      message: error instanceof Error ? error.message : `Error desconocido`,
    });
  }
};
export const scheduleAppointment = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const userId = req.user!.id;

    const appointmentData = {
      ...req.body,
      userId,
    };

    const newAppointment = await registerAppService(appointmentData);

    res.status(201).json({
      message: `Agendar un nuevo turno`,
      data: newAppointment,
    });
  } catch (error) {
    res.status(400).json({
      message: error instanceof Error ? error.message : `Error desconocido`,
    });
  }
};

export const cancelAppointment = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const cancelledTurno = await cancelledAppService(
      parseInt(req.params.id, 10)
    );
    res.status(200).json({
      message: `Cambiar el status de un turno a Cancelled`,
      data: cancelledTurno,
    });
  } catch (error) {
    res.status(404).json({
      message: error instanceof Error ? error.message : `Error desconocido`,
    });
  }
};
