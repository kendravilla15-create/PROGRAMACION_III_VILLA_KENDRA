import { Module } from '@nestjs/common';
import { PracticaController } from './practica.controller';

@Module({
  controllers: [PracticaController]
})
export class PracticaModule {}
