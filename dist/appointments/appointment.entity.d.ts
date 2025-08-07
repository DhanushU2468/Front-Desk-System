import { BaseEntity } from '../database/base.entity';
import { Doctor } from '../doctors/doctor.entity';
import { Patient } from '../patients/patient.entity';
import { User } from '../users/user.entity';
export declare enum AppointmentStatus {
    SCHEDULED = "scheduled",
    CONFIRMED = "confirmed",
    IN_PROGRESS = "in_progress",
    COMPLETED = "completed",
    CANCELLED = "cancelled",
    NO_SHOW = "no_show"
}
export declare enum AppointmentType {
    CONSULTATION = "consultation",
    FOLLOW_UP = "follow_up",
    EMERGENCY = "emergency",
    ROUTINE_CHECKUP = "routine_checkup"
}
export declare class Appointment extends BaseEntity {
    appointmentDate: Date;
    appointmentTime: string;
    status: AppointmentStatus;
    type: AppointmentType;
    reason: string;
    notes: string;
    duration: number;
    queuePosition: number;
    patient: Patient;
    doctor: Doctor;
    createdBy: User;
    patientId: number;
    doctorId: number;
    createdById: number;
}
