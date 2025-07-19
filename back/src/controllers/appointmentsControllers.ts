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
    res.status(200).json({
      mesage: `Obtener listado de todos los turnos`,
      data: await getAppService(),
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
    res.status(200).json({
      message: `Obtener detalle del turno con un id especifico`,
      data: await getAppByIdService(parseInt(req.params.id, 10)),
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
    res.status(201).json({
      mesagge: `Agendar un nuevo turno`,
      data: await registerAppService(req.body),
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
    res.status(200).json({
      message: `Cambiar el status de un turno a Cancelled`,
      data: await cancelledAppService(parseInt(req.params.id, 10)),
    });
  } catch (error) {
    res.status(404).json({
      message: error instanceof Error ? error.message : `Error desconocido`,
    });
  }
};
