import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppointmentsModule } from '../appointments/appointments.module';
import { QueueController } from './queue.controller';
import { Queue } from './queue.entity';
import { QueueService } from './queue.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Queue]),
    AppointmentsModule
  ],
  providers: [QueueService],
  controllers: [QueueController],
})
export class QueueModule {}
