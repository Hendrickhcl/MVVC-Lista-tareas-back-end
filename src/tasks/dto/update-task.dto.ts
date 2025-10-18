// src/tasks/dto/update-task.dto.ts
import { IsString, IsOptional, IsEnum, IsBoolean, IsDateString } from 'class-validator';

export class UpdateTaskDto {
  @IsString()
  @IsOptional()
  title?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsEnum(['baja', 'media', 'alta'])
  @IsOptional()
  priority?: string;

  @IsEnum(['pendiente', 'en_progreso', 'completada'])
  @IsOptional()
  status?: string;

  @IsBoolean()
  @IsOptional()
  completed?: boolean;

  @IsDateString()
  @IsOptional()
  dueDate?: string;
}
