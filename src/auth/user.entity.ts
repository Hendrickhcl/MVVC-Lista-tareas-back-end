import { Entity, Column, PrimaryGeneratedColumn, OneToMany, Generated } from 'typeorm';
import { TaskEntity } from '../tasks/task.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @OneToMany(() => TaskEntity, task => task.user)
  tasks: TaskEntity[];
}
