import { IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateQueueDto {
  @IsOptional()
  @IsNumber()
  patientId?: number;

  @IsOptional()
  @IsNumber()
  doctorId?: number;

  @IsOptional()
  @IsNumber()
  position?: number;

  @IsOptional()
  @IsString()
  status?: 'waiting' | 'in-progress' | 'completed' | 'cancelled';

  @IsOptional()
  @IsString()
  notes?: string;
}
