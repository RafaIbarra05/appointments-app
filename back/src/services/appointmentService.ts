import { ScheduleAppDTO } from "../dto/AppointmentsDTO";
import { IAppointment, Status } from "../interfaces/IAppointments";
import { getUsersByIdService } from "./usersService";

const appointmenstList: IAppointment[] = [];
let id: number = 1;

export const getAppService = async (): Promise<IAppointment[]> => {
  return appointmenstList;
};

export const getAppByIdService = async (id: number): Promise<IAppointment> => {
  const appFound = appointmenstList.find((app) => app.id === id);
  if (!appFound) throw new Error(`El turno ${id} no fue encontrado`);
  else return appFound;
};

export const cancelledAppService = async (
  id: number
): Promise<IAppointment> => {
  const appFound = appointmenstList.find((app) => app.id === id);
  if (!appFound) throw new Error(`El turno ${id} no fue encontrado`);

  appFound.status = Status.cancelled;
  return appFound;
};

export const registerAppService = async (
  appointments: ScheduleAppDTO
): Promise<ScheduleAppDTO> => {
  await getUsersByIdService(appointments.userId);

  const appFound = appointmenstList.find(
    (app) =>
      new Date(app.date).getTime() === new Date(appointments.date).getTime() &&
      app.time === appointments.time &&
      app.userId === appointments.userId
  );
  if (appFound)
    throw Error(`El turno ya existe para el usuario ${appointments.userId}`);

  const appointment: IAppointment = {
    id: id++,
    date: new Date(appointments.date),
    time: appointments.time,
    userId: appointments.userId,
    status: Status.active,
  };
  appointmenstList.push(appointment);
  return appointment;
};

/* 
En el servicio de turnos:

Implementar una función que pueda retornar el arreglo completo de turnos.

Implementar una función que pueda obtener el detalle de un turno por ID.

Implementar una función que pueda crear un nuevo turno, siempre guardando, además, el ID del usuario que ha creado dicho turno. NO PUEDE HABER UN TURNO SIN ID DE USUARIO. 

Implementar una función que reciba el id de un turno específico y una vez identificado el turno correspondiente, cambiar su estado a “cancelled”. */
