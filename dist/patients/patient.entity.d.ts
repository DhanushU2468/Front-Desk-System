import { Appointment } from '../appointments/appointment.entity';
import { BaseEntity } from '../database/base.entity';
import { Queue } from '../queue/queue.entity';
export declare class Patient extends BaseEntity {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    dateOfBirth: Date;
    gender: string;
    address: string;
    medicalHistory: string;
    allergies: string;
    appointments: Appointment[];
    queues: Queue[];
}
