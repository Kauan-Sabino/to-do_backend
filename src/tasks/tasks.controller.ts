// src/tasks/tasks.controller.ts
import { Controller, Get, Post, Put, Delete, Param, Body, NotFoundException } from '@nestjs/common';
import { TasksService } from './tasks.service'; // Importar o service


@Controller('tasks')
export class TasksController {
  // Injeção de dependência via construtor
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  findAll(): any[] { // Retorna array de qualquer tipo por enquanto
    return this.tasksService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): any {
    const task = this.tasksService.findOne(parseInt(id, 10));
    if (!task) {
        throw new NotFoundException(`Produto com ID ${id} não encontrado.`);
    }
    return task;
  }

  @Post()
  create(@Body() createtaskDto: any): any {
    return this.tasksService.create(createtaskDto);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updatetaskDto: any): any {
    const task = this.tasksService.update(parseInt(id, 10), updatetaskDto);
    if (!task) {
        throw new NotFoundException(`Produto com ID ${id} não encontrado para atualizar.`);
    }
    return task;
  }

  @Delete(':id')
  remove(@Param('id') id: string): any {
    const removed = this.tasksService.remove(parseInt(id, 10));
    if (!removed) {
        throw new NotFoundException(`Produto com ID ${id} não encontrado para remover.`);
    }
    return { message: `Produto com ID ${id} removido com sucesso.` };
  }
}