import { Type } from 'class-transformer';
import { IsDate, IsEmail, IsEnum, IsString } from 'class-validator';

export class CreatePatientDto {
  @IsString()
  firstName: string;

  @IsString()
  lastName: string;

  @IsEmail()
  email: string;

  @IsString()
  phone?: string;

  @IsDate()
  @Type(() => Date)
  dateOfBirth: Date;

  @IsEnum(['male', 'female', 'other'])
  gender: string;

  @IsString()
  address?: string;

  @IsString()
  medicalHistory?: string;

  @IsString()
  allergies?: string;
}
