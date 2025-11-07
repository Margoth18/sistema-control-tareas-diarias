export class Task {
  id: string;
  descripcion: string;
  estado: 'pendiente' | 'completada';
  prioridad: 'Alta' | 'Media' | 'Baja';
  fechaCreacion: Date;
  fechaLimite?: Date;
  categoriaId: string;
}