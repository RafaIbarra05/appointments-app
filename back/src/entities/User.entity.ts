import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { Credential } from "./Credentials.entities";
import { Appointment } from "./Appointments.entity";

@Entity("users")
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "varchar", length: 255, nullable: false })
  name: string;
  @Column({ type: "varchar", length: 255, unique: true, nullable: false })
  email: string;
  @Column({ type: "varchar", nullable: false })
  birthdate: Date;
  @Column({ type: "int", unique: true, nullable: false })
  nDni: number;
  @OneToOne(() => Credential, { cascade: true })
  @JoinColumn()
  credentials: Credential;
  @OneToMany(() => Appointment, (appointment) => appointment.user)
  appointments: Appointment[];
  @CreateDateColumn()
  createdAt: Date;
  @UpdateDateColumn()
  updateAt: Date;
}
