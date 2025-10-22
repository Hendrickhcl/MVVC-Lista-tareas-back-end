// src/tasks/tasks.service.ts
import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task } from './entities/task.entity';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private taskRepository: Repository<Task>,
  ) { }

  // Crear tarea asociada al usuario autenticado
  async create(createTaskDto: CreateTaskDto, userId: number): Promise<Task> {
    const task = this.taskRepository.create({
      ...createTaskDto,
      userId: userId, // Asociar al usuario actual
    });
    return await this.taskRepository.save(task);
  }

  // Obtener solo las tareas del usuario autenticado
  async findAll(userId: number): Promise<Task[]> {
    return await this.taskRepository.find({
      where: { userId: userId },
      order: { createdAt: 'DESC' },
    });
  }

  //  Obtener tarea solo si pertenece al usuario
  async findOne(id: number, userId: number): Promise<Task> {
    const task = await this.taskRepository.findOne({
      where: { id, userId }
    });

    if (!task) {
      throw new NotFoundException(`Tarea con ID ${id} no encontrada o no tienes permiso`);
    }

    return task;
  }

  //  Actualizar solo si la tarea pertenece al usuario
  async update(id: number, updateTaskDto: UpdateTaskDto, userId: number): Promise<Task> {
    const task = await this.findOne(id, userId);
    Object.assign(task, updateTaskDto);
    return await this.taskRepository.save(task);
  }

  //  Eliminar solo si la tarea pertenece al usuario
  async remove(id: number, userId: number): Promise<{ message: string }> {
    const task = await this.findOne(id, userId);
    await this.taskRepository.remove(task);
    return { message: 'Tarea eliminada exitosamente' };
  }
}
