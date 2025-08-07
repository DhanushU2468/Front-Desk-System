import { IsDateString, IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';
import { AppointmentStatus, AppointmentType } from '../appointment.entity';

export class CreateAppointmentDto {
  @IsDateString()
  appointmentDate: string;

  @IsString()
  appointmentTime: string;

  @IsEnum(AppointmentStatus)
  @IsOptional()
  status?: AppointmentStatus;

  @IsEnum(AppointmentType)
  @IsOptional()
  type?: AppointmentType;

  @IsString()
  @IsOptional()
  reason?: string;

  @IsString()
  @IsOptional()
  notes?: string;

  @IsNumber()
  @IsOptional()
  duration?: number;

  @IsNumber()
  patientId: number;

  @IsNumber()
  doctorId: number;
}
