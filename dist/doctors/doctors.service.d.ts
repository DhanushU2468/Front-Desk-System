import { Repository } from 'typeorm';
import { Doctor } from './doctor.entity';
export declare class DoctorsService {
    private readonly doctorRepository;
    constructor(doctorRepository: Repository<Doctor>);
    create(doctorData: Partial<Doctor>): Promise<Doctor>;
    findAll(): Promise<Doctor[]>;
    findOne(id: number): Promise<Doctor>;
    update(id: number, updateData: Partial<Doctor>): Promise<Doctor>;
    remove(id: number): Promise<void>;
}
