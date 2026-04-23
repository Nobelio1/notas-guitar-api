import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AcordeFavorito } from '../database/entities/acorde-favorito.entity';

@Injectable()
export class FavoritosService {
  constructor(
    @InjectRepository(AcordeFavorito)
    private favoritoRepository: Repository<AcordeFavorito>,
  ) {}

  async agregarFavorito(idUsuario: number, idPosicion: number): Promise<AcordeFavorito> {
    const existe = await this.favoritoRepository.findOne({
      where: { idUsuario, idPosicion },
    });

    if (existe) {
      return existe;
    }

    const nuevoFavorito = this.favoritoRepository.create({
      idUsuario,
      idPosicion,
    });

    return this.favoritoRepository.save(nuevoFavorito);
  }

  async obtenerFavoritosDeUsuario(idUsuario: number): Promise<AcordeFavorito[]> {
    return this.favoritoRepository.find({
      where: { idUsuario },
      relations: ['posicion', 'posicion.acorde'],
    });
  }

  async eliminarFavorito(idFavorito: number): Promise<void> {
    const favorito = await this.favoritoRepository.findOne({ where: { id: idFavorito } });
    if (!favorito) {
      throw new NotFoundException(`Favorito con id ${idFavorito} no encontrado`);
    }
    await this.favoritoRepository.remove(favorito);
  }
}
