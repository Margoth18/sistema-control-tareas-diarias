import { 
  IsString, 
  IsIn, 
  IsOptional, 
  IsDateString, 
  IsUUID 
} from 'class-validator';

export class CreateTaskDto {
  @IsString()
  descripcion: string;

  @IsIn(['pendiente', 'completada'])
  estado: string;

  @IsIn(['Alta', 'Media', 'Baja'])
  prioridad: string;

  @IsOptional()
  @IsDateString()
  fechaLimite?: Date;

  @IsUUID()
  categoriaId: string;
}
