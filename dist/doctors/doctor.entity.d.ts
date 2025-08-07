import { Appointment } from '../appointments/appointment.entity';
import { BaseEntity } from '../database/base.entity';
import { Queue } from '../queue/queue.entity';
export declare class Doctor extends BaseEntity {
    firstName: string;
    lastName: string;
    email: string;
    specialization: string;
    licenseNumber: string;
    bio: string;
    phone: string;
    isActive: boolean;
    appointments: Appointment[];
    queues: Queue[];
}
