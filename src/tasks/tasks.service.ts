// src/tasks/tasks.service.ts
import { Injectable, NotFoundException } from '@nestjs/common'; // Importe NotFoundException

interface task {
  id: number;
  name: string;
  descricao: string;
  status: 'PENDING' | 'DONE';
}

@Injectable()
export class TasksService {
  // Remova 'readonly' se você pretende reatribuir o array (como em 'remove')
  // Se você *precisa* de 'readonly' aqui, então o método 'remove' precisaria usar splice.
  private tasks: task[] = []; // Array em memória para simular o DB
  private nextId = 1; // Começaremos IDs do 1

  // Para demonstração, vamos adicionar alguns produtos iniciais
  constructor() {
    this.create({ name: 'passear com o cachorro', descricao: 'au au', status: 'DONE' });
    this.create({ name: 'ir a academia', descricao: 'ficar blindão',status: 'PENDING' });
    this.create({ name: 'comprar Mouse Gamer', descricao: 'miska musca mickey mouse', status: 'PENDING' });
  }

  findAll(): task[] {
    return this.tasks; // Retorna o array de produtos
  }

  // Corrigido: Retorna task | undefined, pois o produto pode não ser encontrado
  findOne(id: number): task | undefined {
    return this.tasks.find(task => task.id === id);
  }

  // Alternativa para findOne: Lança um erro se o produto não for encontrado
  findOneOrThrow(id: number): task {
    const task = this.tasks.find(p => p.id === id);
    if (!task) {
      throw new NotFoundException(`Tarefa com ID ${id} não encontrado.`);
    }
    return task;
  }

  create(task: { name: string; descricao: string; status: 'PENDING' | 'DONE' }): task {
    const newtask = { id: this.nextId++, ...task };
    this.tasks.push(newtask);
    return newtask;
  }

  // Corrigido: Retorna task | undefined, pois o produto pode não ser encontrado
  update(id: number, task: { name?: string; descricao: string; status: 'PENDING' | 'DONE' }): task | undefined {
    const index = this.tasks.findIndex(p => p.id === id);
    if (index > -1) {
      this.tasks[index] = { ...this.tasks[index], ...task };
      return this.tasks[index];
    }
    return undefined; // Retorna undefined se não encontrou (ou lance um erro)
  }

  // Alternativa para update: Lança um erro se o produto não for encontrado
  updateOrThrow(id: number, task: { name?: string; ddescricao: string; status: 'PENDING' | 'DONE'}): task {
    const index = this.tasks.findIndex(p => p.id === id);
    if (index === -1) {
      throw new NotFoundException(`Tarefa com ID ${id} não encontrado para atualização.`);
    }
    this.tasks[index] = { ...this.tasks[index], ...task };
    return this.tasks[index];
  }

  // Corrigido: 'tasks' não pode ser 'readonly' se você for reatribuí-lo
  remove(id: number): boolean {
    const initialLength = this.tasks.length;
    this.tasks = this.tasks.filter(p => p.id !== id); // Reatribuição do array
    return this.tasks.length < initialLength; // Retorna true se um produto foi removido
  }

  // Alternativa para remove: Lança um erro se o produto não for encontrado
  removeOrThrow(id: number): void {
    const index = this.tasks.findIndex(p => p.id === id);
    if (index === -1) {
      throw new NotFoundException(`Tarefa com ID ${id} não encontrado para remoção.`);
    }
    this.tasks.splice(index, 1); // Remove no local
  }
}