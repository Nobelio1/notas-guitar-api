import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Acorde } from '../database/entities/acorde.entity';
import { PosicionAcorde } from '../database/entities/posicion-acorde.entity';

@Injectable()
export class AcordesService {
  constructor(
    @InjectRepository(Acorde)
    private acordeRepository: Repository<Acorde>,
    @InjectRepository(PosicionAcorde)
    private posicionRepository: Repository<PosicionAcorde>,
  ) { }

  async buscarPorNombre(nombre: string): Promise<Acorde[]> {
    return this.acordeRepository.find({
      where: {
        nombreCompleto: Like(`%${nombre}%`),
      },
      relations: ['posiciones'],
    });
  }

  async obtenerTodos(): Promise<Acorde[]> {
    return this.acordeRepository.find({
      relations: ['posiciones'],
    });
  }

  async buscarPorDibujo(cuerdas: { cuerda6: number, cuerda5: number, cuerda4: number, cuerda3: number, cuerda2: number, cuerda1: number }): Promise<PosicionAcorde[]> {

    const query = this.posicionRepository.createQueryBuilder('posicion')
      .leftJoinAndSelect('posicion.acorde', 'acorde')
      .addSelect(`(
        ABS(posicion.cuerda_6 - :cuerda6) +
        ABS(posicion.cuerda_5 - :cuerda5) +
        ABS(posicion.cuerda_4 - :cuerda4) +
        ABS(posicion.cuerda_3 - :cuerda3) +
        ABS(posicion.cuerda_2 - :cuerda2) +
        ABS(posicion.cuerda_1 - :cuerda1)
      )`, 'diferencia')
      .setParameters({ ...cuerdas })
      .orderBy('diferencia', 'ASC')
      .limit(10);

    return query.getMany();
  }
}
