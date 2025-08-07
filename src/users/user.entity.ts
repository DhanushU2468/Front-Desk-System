import { Column, Entity, OneToMany } from 'typeorm';
import { Appointment } from '../appointments/appointment.entity';
import { BaseEntity } from '../database/base.entity';

export enum UserRole {
  ADMIN = 'admin',
  RECEPTIONIST = 'receptionist',
  DOCTOR = 'doctor',
}

@Entity('users')
export class User extends BaseEntity {
  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.RECEPTIONIST,
  })
  role: UserRole;

  @Column({ nullable: true })
  phone: string;

  @OneToMany(() => Appointment, appointment => appointment.createdBy)
  appointments: Appointment[];
}
