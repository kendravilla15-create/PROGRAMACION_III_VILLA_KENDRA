import { Controller, Get, Param, Query } from '@nestjs/common';
import { PracticaService } from './practica.service';

@Controller('practica')
export class PracticaController {

    constructor (
        private readonly practicaService: PracticaService
    ){}

    @Get('saludo/:nombre')
    saludo(@Param('nombre')nombre: string){
        return this.practicaService.saludar(nombre)
    }

    @Get('suma')
    suma(@Query('numero1')numero1:string,
         @Query('numero2')numero2:string,
        ):any{
        return this.practicaService.sumar(numero1, numero2)
    }
    
}
