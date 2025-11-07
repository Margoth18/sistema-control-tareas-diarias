import { IsNotEmpty } from 'class-validator';
export class CreateCategoryDto {
     @IsNotEmpty()
  nombre: string;
}
