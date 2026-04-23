import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FavoritosController } from './favoritos.controller';
import { FavoritosService } from './favoritos.service';
import { AcordeFavorito } from '../database/entities/acorde-favorito.entity';

@Module({
  imports: [TypeOrmModule.forFeature([AcordeFavorito])],
  controllers: [FavoritosController],
  providers: [FavoritosService]
})
export class FavoritosModule {}
