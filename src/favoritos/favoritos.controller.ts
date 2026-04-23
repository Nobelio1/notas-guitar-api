import { Controller, Get, Post, Delete, Param, Body, ParseIntPipe } from '@nestjs/common';
import { FavoritosService } from './favoritos.service';

export class AgregarFavoritoDto {
  idUsuario: number;
  idPosicion: number;
}

@Controller('favoritos')
export class FavoritosController {
  constructor(private readonly favoritosService: FavoritosService) {}

  @Post()
  async agregarFavorito(@Body() body: AgregarFavoritoDto) {
    return this.favoritosService.agregarFavorito(body.idUsuario, body.idPosicion);
  }

  @Get('usuario/:idUsuario')
  async obtenerFavoritos(@Param('idUsuario', ParseIntPipe) idUsuario: number) {
    return this.favoritosService.obtenerFavoritosDeUsuario(idUsuario);
  }

  @Delete(':idFavorito')
  async eliminarFavorito(@Param('idFavorito', ParseIntPipe) idFavorito: number) {
    await this.favoritosService.eliminarFavorito(idFavorito);
    return { success: true, message: 'Favorito eliminado' };
  }
}
