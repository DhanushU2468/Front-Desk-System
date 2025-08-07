import { CreateQueueDto } from './dto/create-queue.dto';
import { UpdateQueueDto } from './dto/update-queue.dto';
import { QueueService } from './queue.service';
export declare class QueueController {
    private readonly queueService;
    constructor(queueService: QueueService);
    create(createQueueDto: CreateQueueDto): Promise<import("./queue.entity").Queue>;
    findAll(): Promise<import("./queue.entity").Queue[]>;
    findActive(): Promise<import("./queue.entity").Queue[]>;
    findOne(id: string): Promise<import("./queue.entity").Queue>;
    update(id: string, updateQueueDto: UpdateQueueDto): Promise<import("./queue.entity").Queue>;
    remove(id: string): Promise<void>;
}
