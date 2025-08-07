import { Appointment } from '../appointments/appointment.entity';
import { BaseEntity } from '../database/base.entity';
export declare enum UserRole {
    ADMIN = "admin",
    RECEPTIONIST = "receptionist",
    DOCTOR = "doctor"
}
export declare class User extends BaseEntity {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    role: UserRole;
    phone: string;
    appointments: Appointment[];
}
