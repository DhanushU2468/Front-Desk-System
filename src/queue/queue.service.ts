import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateQueueDto } from './dto/create-queue.dto';
import { UpdateQueueDto } from './dto/update-queue.dto';
import { Queue } from './queue.entity';

@Injectable()
export class QueueService {
  constructor(
    @InjectRepository(Queue)
    private queueRepository: Repository<Queue>,
  ) {}

  async create(createQueueDto: CreateQueueDto): Promise<Queue> {
    const queue = this.queueRepository.create(createQueueDto);
    return this.queueRepository.save(queue);
  }

  async findAll(): Promise<Queue[]> {
    return this.queueRepository.find({
      relations: ['patient', 'doctor'],
      order: { position: 'ASC' },
    });
  }

  async findActive(): Promise<Queue[]> {
    return this.queueRepository.find({
      where: { status: 'waiting' },
      relations: ['patient', 'doctor'],
      order: { position: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Queue> {
    return this.queueRepository.findOne({
      where: { id },
      relations: ['patient', 'doctor'],
    });
  }

  async update(id: number, updateQueueDto: UpdateQueueDto): Promise<Queue> {
    await this.queueRepository.update(id, updateQueueDto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.queueRepository.delete(id);
  }
}
