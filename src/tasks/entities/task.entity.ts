// src/tasks/entities/task.entity.ts
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn
} from 'typeorm';
import { User } from '../../auth/entities/user.entity';

@Entity('tasks')
export class Task {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 200 })
  title: string;

  @Column({ type: 'text' })
  description: string;

  @Column({
    type: 'enum',
    enum: ['baja', 'media', 'alta'],
    default: 'media'
  })
  priority: string;

  @Column({
    type: 'enum',
    enum: ['pendiente', 'en_progreso', 'completada'],
    default: 'pendiente'
  })
  status: string;

  @Column({ type: 'boolean', default: false })
  completed: boolean;

  @Column({ type: 'date', nullable: true })
  dueDate: Date;

  @ManyToOne(() => User, { eager: false })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  userId: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
