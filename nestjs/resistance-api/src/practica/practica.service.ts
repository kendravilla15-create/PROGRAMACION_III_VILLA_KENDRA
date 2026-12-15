import { Injectable } from '@nestjs/common';

@Injectable()
export class PracticaService {

    saludar(nombre:string): any{
         return {
            mensaje:"Consulta Exitosa",
            saludo:"Hola Estimado,"+nombre
         }
    }
sumar(numero1: string, numero2: string):any{
        return {
            mensaje:"SUMA EXITOSA",
            resultado: Number(numero1)+Number(numero2)
        }

}
}
