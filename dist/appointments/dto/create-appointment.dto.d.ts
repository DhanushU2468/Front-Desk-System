import { AppointmentStatus, AppointmentType } from '../appointment.entity';
export declare class CreateAppointmentDto {
    appointmentDate: string;
    appointmentTime: string;
    status?: AppointmentStatus;
    type?: AppointmentType;
    reason?: string;
    notes?: string;
    duration?: number;
    patientId: number;
    doctorId: number;
}
