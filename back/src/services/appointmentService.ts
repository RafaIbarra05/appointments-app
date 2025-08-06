import { ScheduleAppDTO } from "../dto/AppointmentsDTO";
import { Appointment } from "../entities/Appointments.entity";
import { Status } from "../interfaces/IAppointments";
import { AppointmentRepository } from "../repositories/Appointments.Repository";

import { getUsersByIdService } from "./usersService";

export const getAppService = async (userId: number): Promise<Appointment[]> => {
  return await AppointmentRepository.find({
    where: { user: { id: userId } },
  });
};

export const getAppByIdService = async (id: number): Promise<Appointment> => {
  const appFound = await AppointmentRepository.findOne({ where: { id: id } });
  if (!appFound) throw new Error(`El turno ${id} no fue encontrado`);
  else return appFound;
};

export const cancelledAppService = async (id: number): Promise<Appointment> => {
  const appFound = await AppointmentRepository.findOne({ where: { id: id } });
  if (!appFound) throw new Error(`El turno ${id} no fue encontrado`);

  appFound.status = Status.cancelled;
  await AppointmentRepository.save(appFound);
  return appFound;
};

export const registerAppService = async (
  appointment: ScheduleAppDTO
): Promise<ScheduleAppDTO> => {
  await getUsersByIdService(appointment.userId);

  await AppointmentRepository.validateAllowApp(
    appointment.date,
    appointment.time
  );
  await AppointmentRepository.validateExistApp(
    appointment.userId,
    appointment.date,
    appointment.time
  );

  const newAppointment: Appointment = AppointmentRepository.create({
    date: appointment.date,
    time: appointment.time,
    user: { id: appointment.userId },
  });

  await AppointmentRepository.save(newAppointment);
  return {
    date: newAppointment.date,
    time: newAppointment.time,
    userId: newAppointment.user.id,
  };
};

/* 
En el servicio de turnos:

Implementar una función que pueda retornar el arreglo completo de turnos.

Implementar una función que pueda obtener el detalle de un turno por ID.

Implementar una función que pueda crear un nuevo turno, siempre guardando, además, el ID del usuario que ha creado dicho turno. NO PUEDE HABER UN TURNO SIN ID DE USUARIO. 

Implementar una función que reciba el id de un turno específico y una vez identificado el turno correspondiente, cambiar su estado a “cancelled”. */
