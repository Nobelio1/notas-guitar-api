import { Controller, Get, Post, Query, Body } from '@nestjs/common';
import { AcordesService } from './acordes.service';

export class BuscarPorDibujoDto {
  cuerda6: number;
  cuerda5: number;
  cuerda4: number;
  cuerda3: number;
  cuerda2: number;
  cuerda1: number;
}

@Controller('acordes')
export class AcordesController {
  constructor(private readonly acordesService: AcordesService) {}

  @Get()
  async obtenerTodos() {
    return this.acordesService.obtenerTodos();
  }

  @Get('buscar')
  async buscarPorNombre(@Query('nombre') nombre: string) {
    if (!nombre) {
      return this.acordesService.obtenerTodos();
    }
    return this.acordesService.buscarPorNombre(nombre);
  }

  @Post('buscar-dibujo')
  async buscarPorDibujo(@Body() dibujo: BuscarPorDibujoDto) {
    return this.acordesService.buscarPorDibujo(dibujo);
  }
}
