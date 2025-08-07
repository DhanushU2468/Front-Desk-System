import { Column, Entity, OneToMany } from 'typeorm';
import { Appointment } from '../appointments/appointment.entity';
import { BaseEntity } from '../database/base.entity';
import { Queue } from '../queue/queue.entity';

@Entity('doctors')
export class Doctor extends BaseEntity {
  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ unique: true })
  email: string;

  @Column()
  specialization: string;

  @Column()
  licenseNumber: string;

  @Column({ type: 'text', nullable: true })
  bio: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @OneToMany(() => Appointment, appointment => appointment.doctor)
  appointments: Appointment[];

  @OneToMany(() => Queue, queue => queue.doctor)
  queues: Queue[];
}
