import { Controller, Get, Post, Body, Param, ParseIntPipe } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';

export class CrearUsuarioDto {
  nombre: string;
  correoElectronico: string;
  contrasena: string;
}

@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) { }

  @Post()
  async crearUsuario(@Body() body: CrearUsuarioDto) {
    return this.usuariosService.crear(body);
  }

  @Get(':id')
  async obtenerUsuario(@Param('id', ParseIntPipe) id: number) {
    return this.usuariosService.obtenerPorId(id);
  }
}
