export declare class UpdateQueueDto {
    patientId?: number;
    doctorId?: number;
    position?: number;
    status?: 'waiting' | 'in-progress' | 'completed' | 'cancelled';
    notes?: string;
}
