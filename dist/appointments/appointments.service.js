"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppointmentsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const doctors_service_1 = require("../doctors/doctors.service");
const patients_service_1 = require("../patients/patients.service");
const appointment_entity_1 = require("./appointment.entity");
let AppointmentsService = class AppointmentsService {
    constructor(appointmentRepository, patientsService, doctorsService) {
        this.appointmentRepository = appointmentRepository;
        this.patientsService = patientsService;
        this.doctorsService = doctorsService;
    }
    async create(createAppointmentDto, createdById) {
        const patient = await this.patientsService.findOne(createAppointmentDto.patientId);
        const doctor = await this.doctorsService.findOne(createAppointmentDto.doctorId);
        const appointment = this.appointmentRepository.create({
            ...createAppointmentDto,
            patient,
            doctor,
            createdById,
        });
        return this.appointmentRepository.save(appointment);
    }
    async findAll() {
        return this.appointmentRepository.find({
            relations: ['patient', 'doctor', 'createdBy'],
        });
    }
    async findOne(id) {
        const appointment = await this.appointmentRepository.findOne({
            where: { id },
            relations: ['patient', 'doctor', 'createdBy'],
        });
        if (!appointment) {
            throw new common_1.NotFoundException(`Appointment with ID ${id} not found`);
        }
        return appointment;
    }
    async update(id, updateAppointmentDto) {
        await this.appointmentRepository.update(id, updateAppointmentDto);
        return this.findOne(id);
    }
    async remove(id) {
        const result = await this.appointmentRepository.delete(id);
        if (result.affected === 0) {
            throw new common_1.NotFoundException(`Appointment with ID ${id} not found`);
        }
    }
    async findByDate(date) {
        return this.appointmentRepository.find({
            where: { appointmentDate: new Date(date) },
            relations: ['patient', 'doctor'],
        });
    }
    async findByDoctor(doctorId) {
        return this.appointmentRepository.find({
            where: { doctorId },
            relations: ['patient', 'doctor'],
        });
    }
    async findByPatient(patientId) {
        return this.appointmentRepository.find({
            where: { patientId },
            relations: ['patient', 'doctor'],
        });
    }
};
exports.AppointmentsService = AppointmentsService;
exports.AppointmentsService = AppointmentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(appointment_entity_1.Appointment)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        patients_service_1.PatientsService,
        doctors_service_1.DoctorsService])
], AppointmentsService);
//# sourceMappingURL=appointments.service.js.map