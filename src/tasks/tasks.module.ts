import { Module, forwardRef } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { TasksController } from './tasks.controller';
import { CategoriesModule } from '../categories/categories.module';

@Module({
  imports: [forwardRef(() => CategoriesModule)], 
  controllers: [TasksController],
  providers: [TasksService],
  exports: [TasksService], 
})
export class TasksModule {}