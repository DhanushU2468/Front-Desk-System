import { Repository } from 'typeorm';
import { Patient } from './patient.entity';
export declare class PatientsService {
    private readonly patientRepository;
    constructor(patientRepository: Repository<Patient>);
    create(patientData: Partial<Patient>): Promise<Patient>;
    findAll(): Promise<Patient[]>;
    findOne(id: number): Promise<Patient>;
    update(id: number, updateData: Partial<Patient>): Promise<Patient>;
    remove(id: number): Promise<void>;
}
