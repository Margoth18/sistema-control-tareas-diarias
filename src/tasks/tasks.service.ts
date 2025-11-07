import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { Task } from './entities/task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { CategoriesService } from '../categories/categories.service';

@Injectable()
export class TasksService {
  private tasks: Task[] = [];

  constructor(private readonly categoriesService: CategoriesService) {}

  create(createTaskDto: CreateTaskDto): Task {
    if (!this.categoriesService.exists(createTaskDto.categoriaId)) {
      throw new NotFoundException(`Categoría con ID ${createTaskDto.categoriaId} no encontrada`);
    }

    if (createTaskDto.fechaLimite) {
      const fechaLimite = new Date(createTaskDto.fechaLimite);
      const fechaActual = new Date();
      
      if (fechaLimite < fechaActual) {
        throw new BadRequestException('La fecha límite no puede ser anterior a la fecha actual');
      }
    }

    const task: Task = {
      id: uuidv4(),
      fechaCreacion: new Date(),
      descripcion: createTaskDto.descripcion,
      estado: createTaskDto.estado as 'pendiente' | 'completada',
      prioridad: createTaskDto.prioridad as 'Alta' | 'Media' | 'Baja',
      fechaLimite: createTaskDto.fechaLimite,
      categoriaId: createTaskDto.categoriaId,
    };
    
    this.tasks.push(task);
    return task;
  }

  findAll(): Task[] {
    return this.tasks.map(task => ({
      ...task,
      fechaCreacion: new Date(task.fechaCreacion),
      fechaLimite: task.fechaLimite ? new Date(task.fechaLimite) : undefined
    }));
  }

  findOne(id: string): Task {
    const task = this.tasks.find(t => t.id === id);
    if (!task) {
      throw new NotFoundException(`Tarea con ID ${id} no encontrada`);
    }
    
    return {
      ...task,
      fechaCreacion: new Date(task.fechaCreacion),
      fechaLimite: task.fechaLimite ? new Date(task.fechaLimite) : undefined
    };
  }

  update(id: string, updateTaskDto: UpdateTaskDto): Task {
    const taskIndex = this.tasks.findIndex(t => t.id === id);
    if (taskIndex === -1) {
      throw new NotFoundException(`Tarea con ID ${id} no encontrada`);
    }

    // Verificar categoría si se está actualizando
    if (updateTaskDto.categoriaId && !this.categoriesService.exists(updateTaskDto.categoriaId)) {
      throw new NotFoundException(`Categoría con ID ${updateTaskDto.categoriaId} no encontrada`);
    }

    // Validar fecha límite si se está actualizando
    if (updateTaskDto.fechaLimite) {
      const fechaLimite = new Date(updateTaskDto.fechaLimite);
      const fechaActual = new Date();
      
      if (fechaLimite < fechaActual) {
        throw new BadRequestException('La fecha límite no puede ser anterior a la fecha actual');
      }
    }

    // Crear el objeto actualizado con tipos explícitos
    const updatedTask: Task = {
      ...this.tasks[taskIndex],
      ...(updateTaskDto.descripcion && { descripcion: updateTaskDto.descripcion }),
      ...(updateTaskDto.estado && { estado: updateTaskDto.estado as 'pendiente' | 'completada' }),
      ...(updateTaskDto.prioridad && { prioridad: updateTaskDto.prioridad as 'Alta' | 'Media' | 'Baja' }),
      ...(updateTaskDto.fechaLimite && { fechaLimite: updateTaskDto.fechaLimite }),
      ...(updateTaskDto.categoriaId && { categoriaId: updateTaskDto.categoriaId }),
    };

    this.tasks[taskIndex] = updatedTask;
    return updatedTask;
  }

  remove(id: string): void {
    const taskIndex = this.tasks.findIndex(t => t.id === id);
    if (taskIndex === -1) {
      throw new NotFoundException(`Tarea con ID ${id} no encontrada`);
    }
    this.tasks.splice(taskIndex, 1);
  }

  findByStatus(estado: string): Task[] {
    if (!['pendiente', 'completada'].includes(estado)) {
      throw new BadRequestException('Estado debe ser "pendiente" o "completada"');
    }
    
    return this.tasks
      .filter(task => task.estado === estado)
      .map(task => ({
        ...task,
        fechaCreacion: new Date(task.fechaCreacion),
        fechaLimite: task.fechaLimite ? new Date(task.fechaLimite) : undefined
      }));
  }

  findByPriority(prioridad: string): Task[] {
    if (!['Alta', 'Media', 'Baja'].includes(prioridad)) {
      throw new BadRequestException('Prioridad debe ser "Alta", "Media" o "Baja"');
    }
    
    return this.tasks
      .filter(task => task.prioridad === prioridad)
      .map(task => ({
        ...task,
        fechaCreacion: new Date(task.fechaCreacion),
        fechaLimite: task.fechaLimite ? new Date(task.fechaLimite) : undefined
      }));
  }

  findByCategory(categoriaId: string): Task[] {
    if (!this.categoriesService.exists(categoriaId)) {
      throw new NotFoundException(`Categoría con ID ${categoriaId} no encontrada`);
    }
    
    return this.tasks
      .filter(task => task.categoriaId === categoriaId)
      .map(task => ({
        ...task,
        fechaCreacion: new Date(task.fechaCreacion),
        fechaLimite: task.fechaLimite ? new Date(task.fechaLimite) : undefined
      }));
  }

  toggleStatus(id: string): Task {
    const task = this.findOne(id);
    const updatedTask: Task = {
      ...task,
      estado: task.estado === 'pendiente' ? 'completada' : 'pendiente'
    };
    
    const taskIndex = this.tasks.findIndex(t => t.id === id);
    this.tasks[taskIndex] = updatedTask;
    
    return updatedTask;
  }
}