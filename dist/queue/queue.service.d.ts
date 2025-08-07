import { Repository } from 'typeorm';
import { CreateQueueDto } from './dto/create-queue.dto';
import { UpdateQueueDto } from './dto/update-queue.dto';
import { Queue } from './queue.entity';
export declare class QueueService {
    private queueRepository;
    constructor(queueRepository: Repository<Queue>);
    create(createQueueDto: CreateQueueDto): Promise<Queue>;
    findAll(): Promise<Queue[]>;
    findActive(): Promise<Queue[]>;
    findOne(id: number): Promise<Queue>;
    update(id: number, updateQueueDto: UpdateQueueDto): Promise<Queue>;
    remove(id: number): Promise<void>;
}
