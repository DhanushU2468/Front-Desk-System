import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';
import { PatientsService } from './patients.service';
export declare class PatientsController {
    private readonly patientsService;
    constructor(patientsService: PatientsService);
    create(createPatientDto: CreatePatientDto): Promise<import("./patient.entity").Patient>;
    findAll(): Promise<import("./patient.entity").Patient[]>;
    findOne(id: string): Promise<import("./patient.entity").Patient>;
    update(id: string, updatePatientDto: UpdatePatientDto): Promise<import("./patient.entity").Patient>;
    remove(id: string): Promise<void>;
}
