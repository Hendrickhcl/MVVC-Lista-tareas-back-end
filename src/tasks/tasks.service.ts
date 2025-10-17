import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TaskEntity } from './task.entity';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(TaskEntity)
    private taskRepository: Repository<TaskEntity>,
  ) { }

  async getAllTasks(userId: string): Promise<TaskEntity[]> {
    return this.taskRepository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async getTask(id: string, userId: string): Promise<TaskEntity> {
    const task = await this.taskRepository.findOne({
      where: { id, userId },
    });

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    return task;
  }

  async createTask(
    userId: string,
    title: string,
    description: string,
    completed: boolean,
  ): Promise<TaskEntity> {
    const task = this.taskRepository.create({
      userId,
      title,
      description,
      completed: completed || false,
    });

    return this.taskRepository.save(task);
  }

  async updateTask(
    id: string,
    userId: string,
    title: string,
    description: string,
    completed: boolean,
  ): Promise<TaskEntity> {
    const task = await this.getTask(id, userId);

    task.title = title;
    task.description = description;
    task.completed = completed;

    return this.taskRepository.save(task);
  }

  async deleteTask(id: string, userId: string): Promise<{ message: string }> {
    const task = await this.getTask(id, userId);
    await this.taskRepository.remove(task);

    return { message: 'Task deleted successfully' };
  }
}
