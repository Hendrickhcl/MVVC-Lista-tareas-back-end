import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { AuthController } from './auth/auth.controller';
import { AuthService } from './auth/auth.service';
import { TasksController } from './tasks/tasks.controller';
import { TasksService } from './tasks/tasks.service';
import { JwtStrategy } from './auth/jwt.strategy';
import { User } from './auth/user.entity';
import { TaskEntity } from './tasks/task.entity';

@Module({
  imports: [
    // Configuración de TypeORM con PostgreSQL
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'taskuser',
      password: 'taskpass123',
      database: 'taskdb',
      entities: [User, TaskEntity],
      synchronize: true, // ⚠️ Solo en desarrollo
      logging: true,
    }),

    // Registrar entidades para usar en servicios
    TypeOrmModule.forFeature([User, TaskEntity]),

    // Configuración JWT
    JwtModule.register({
      secret: '123456',
      signOptions: { expiresIn: '24h' },
    }),
  ],
  controllers: [AuthController, TasksController],
  providers: [AuthService, TasksService, JwtStrategy],
})
export class AppModule { }
