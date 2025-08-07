import { AppointmentsService } from './appointments.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
export declare class AppointmentsController {
    private readonly appointmentsService;
    constructor(appointmentsService: AppointmentsService);
    create(createAppointmentDto: CreateAppointmentDto): Promise<import("./appointment.entity").Appointment>;
    findAll(): Promise<import("./appointment.entity").Appointment[]>;
    findByDate(date: string): Promise<import("./appointment.entity").Appointment[]>;
    findByDoctor(doctorId: string): Promise<import("./appointment.entity").Appointment[]>;
    findByPatient(patientId: string): Promise<import("./appointment.entity").Appointment[]>;
    findOne(id: string): Promise<import("./appointment.entity").Appointment>;
    update(id: string, updateAppointmentDto: UpdateAppointmentDto): Promise<import("./appointment.entity").Appointment>;
    remove(id: string): Promise<void>;
}
