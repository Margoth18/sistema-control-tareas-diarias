import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { Category } from './entities/category.entity';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoriesService {
  private categories: Category[] = [];

  create(createCategoryDto: CreateCategoryDto): Category {
    // Validar que el nombre existe
    if (!createCategoryDto.nombre || createCategoryDto.nombre.trim() === '') {
      throw new BadRequestException('El nombre de la categoría es requerido');
    }

    const nombre = createCategoryDto.nombre.trim();
    
    const existingCategory = this.categories.find(
      cat => cat.nombre.toLowerCase() === nombre.toLowerCase()
    );
    
    if (existingCategory) {
      throw new ConflictException('Ya existe una categoría con este nombre');
    }

    const category: Category = {
      id: uuidv4(), // ← UUID como pide el examen
      nombre: nombre,
    };
    
    this.categories.push(category);
    return category;
  }

  findAll(): Category[] {
    return this.categories;
  }

  findOne(id: string): Category {
    const category = this.categories.find(cat => cat.id === id);
    if (!category) {
      throw new NotFoundException(`Categoría con ID ${id} no encontrada`);
    }
    return category;
  }

  update(id: string, updateCategoryDto: UpdateCategoryDto): Category {
    const categoryIndex = this.categories.findIndex(cat => cat.id === id);
    if (categoryIndex === -1) {
      throw new NotFoundException(`Categoría con ID ${id} no encontrada`);
    }

    if (updateCategoryDto.nombre) {
      const nombre = updateCategoryDto.nombre.trim();
      const existingCategory = this.categories.find(
        (cat, index) => 
          index !== categoryIndex && 
          cat.nombre.toLowerCase() === nombre.toLowerCase()
      );
      
      if (existingCategory) {
        throw new ConflictException('Ya existe una categoría con este nombre');
      }

      this.categories[categoryIndex].nombre = nombre;
    }

    return this.categories[categoryIndex];
  }

  remove(id: string): void {
    const categoryIndex = this.categories.findIndex(cat => cat.id === id);
    if (categoryIndex === -1) {
      throw new NotFoundException(`Categoría con ID ${id} no encontrada`);
    }
    
    this.categories.splice(categoryIndex, 1);
  }

  exists(id: string): boolean {
    return this.categories.some(cat => cat.id === id);
  }
}