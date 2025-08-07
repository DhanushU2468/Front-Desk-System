import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateQueueDto {
  @IsNotEmpty()
  @IsNumber()
  patientId: number;

  @IsNotEmpty()
  @IsNumber()
  doctorId: number;

  @IsOptional()
  @IsNumber()
  position?: number;

  @IsOptional()
  @IsString()
  notes?: string;
}
