import { Repository } from "typeorm";
import { AppDataSource } from "../config/data-source";
import { Appointment } from "../entities/Appointments.entity";
import { Status } from "../interfaces/IAppointments";

export const AppointmentRepository: Repository<Appointment> =
  AppDataSource.getRepository(Appointment).extend({
    validateAllowAppointment: function (date: Date, time: string): void {
      const [hours, minutes] = time.split(":").map(Number);
      const appointmentDate = new Date(date);
      appointmentDate.setHours(hours, minutes, 0);
      const today = new Date();

      const appointmentDateInArg = new Date(
        appointmentDate.getTime() - 3 * 60 * 60 * 1000
      );
      const nowInArg = new Date(new Date().getTime() - 3 * 60 * 60 * 1000);

      if (appointmentDateInArg < nowInArg) {
        throw new Error("No se pueden agendar turnos en fechas pasadas");
      }

      const diffMillSeconds = today.getTime() - appointmentDate.getTime();
      const diffInHours = diffMillSeconds / (1000 * 60 * 60);
      if (diffInHours > 24) {
        throw new Error(
          "No se pueden agendar turnos con menos de 24 horas de antelacion"
        );
      }

      const dayOfWeek = appointmentDateInArg.getUTCDay();
      if (dayOfWeek === 5 || dayOfWeek === 6) {
        throw new Error("No se pueden agentar turnos para los fines de semana");
      }

      if (hours < 8 || hours >= 18) {
        throw new Error("Los turnos deben agendarse entre las 8am y 6pm");
      }
    },

    validateExistisAppointment: async function (
      userId: number,
      date: Date,
      time: string
    ): Promise<void> {
      const appointmentFound = await this.findOne({
        where: {
          user: { id: userId },
          time: time,
          date: date,
          status: Status.active,
        },
      });

      if (appointmentFound)
        throw new Error(
          `El turno ya existe para el usuario ${appointmentFound.user}`
        );
    },
  });
