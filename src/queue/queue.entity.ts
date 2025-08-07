import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Doctor } from '../doctors/doctor.entity';
import { Patient } from '../patients/patient.entity';

@Entity('queue')
export class Queue {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Patient, patient => patient.queues)
  patient: Patient;

  @ManyToOne(() => Doctor, doctor => doctor.queues)
  doctor: Doctor;

  @Column({ default: 1 })
  position: number;

  @Column({ default: 'waiting' })
  status: 'waiting' | 'in-progress' | 'completed' | 'cancelled';

  @Column({ type: 'text', nullable: true })
  notes: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
