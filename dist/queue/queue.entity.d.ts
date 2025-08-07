import { Doctor } from '../doctors/doctor.entity';
import { Patient } from '../patients/patient.entity';
export declare class Queue {
    id: number;
    patient: Patient;
    doctor: Doctor;
    position: number;
    status: 'waiting' | 'in-progress' | 'completed' | 'cancelled';
    notes: string;
    createdAt: Date;
    updatedAt: Date;
}
