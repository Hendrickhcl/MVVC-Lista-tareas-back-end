import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { TasksService } from './tasks.service';

@Controller('tasks')
@UseGuards(AuthGuard('jwt'))
export class TasksController {
  constructor(private tasksService: TasksService) { }

  @Get()
  async getAllTasks(@Request() req) {
    return this.tasksService.getAllTasks(req.user.userId);
  }

  @Get(':id')
  async getTask(@Param('id') id: string, @Request() req) {
    return this.tasksService.getTask(id, req.user.userId);
  }

  @Post()
  async createTask(
    @Body() body: { title: string; description: string; completed: boolean },
    @Request() req,
  ) {
    return this.tasksService.createTask(
      req.user.userId,
      body.title,
      body.description,
      body.completed,
    );
  }

  @Put(':id')
  async updateTask(
    @Param('id') id: string,
    @Body() body: { title: string; description: string; completed: boolean },
    @Request() req,
  ) {
    return this.tasksService.updateTask(
      id,
      req.user.userId,
      body.title,
      body.description,
      body.completed,
    );
  }

  @Delete(':id')
  async deleteTask(@Param('id') id: string, @Request() req) {
    return this.tasksService.deleteTask(id, req.user.userId);
  }
}
