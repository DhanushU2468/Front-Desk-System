import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Appointment } from './appointments/appointment.entity';
import { AppointmentsModule } from './appointments/appointments.module';
import { AuthModule } from './auth/auth.module';
import { Doctor } from './doctors/doctor.entity';
import { DoctorsModule } from './doctors/doctors.module';
import { Patient } from './patients/patient.entity';
import { PatientsModule } from './patients/patients.module';
import { Queue } from './queue/queue.entity';
import { QueueModule } from './queue/queue.module';
import { User } from './users/user.entity';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT) || 3306,
      username: process.env.DB_USERNAME || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_DATABASE || 'front_desk_system',
      entities: [User, Doctor, Patient, Appointment, Queue],
      synchronize: true,
    }),
    AppointmentsModule,
    DoctorsModule,
    PatientsModule,
    UsersModule,
    AuthModule,
    QueueModule,
  ],
})
export class AppModule {}
