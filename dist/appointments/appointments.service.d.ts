import { Repository } from 'typeorm';
import { DoctorsService } from '../doctors/doctors.service';
import { PatientsService } from '../patients/patients.service';
import { Appointment } from './appointment.entity';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
export declare class AppointmentsService {
    private readonly appointmentRepository;
    private readonly patientsService;
    private readonly doctorsService;
    constructor(appointmentRepository: Repository<Appointment>, patientsService: PatientsService, doctorsService: DoctorsService);
    create(createAppointmentDto: CreateAppointmentDto, createdById: number): Promise<Appointment>;
    findAll(): Promise<Appointment[]>;
    findOne(id: number): Promise<Appointment>;
    update(id: number, updateAppointmentDto: UpdateAppointmentDto): Promise<Appointment>;
    remove(id: number): Promise<void>;
    findByDate(date: string): Promise<Appointment[]>;
    findByDoctor(doctorId: number): Promise<Appointment[]>;
    findByPatient(patientId: number): Promise<Appointment[]>;
}
