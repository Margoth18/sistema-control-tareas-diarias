import { Controller, Get} from '@nestjs/common';

@Controller('categories')
export class CategoriesController {
    @Get()
    methodo(){
        return 'hola Patrick '
    }
}
