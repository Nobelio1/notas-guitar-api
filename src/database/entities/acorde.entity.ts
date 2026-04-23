import { Entity, PrimaryGeneratedColumn, Column, OneToMany, Index } from 'typeorm';
import { PosicionAcorde } from './posicion-acorde.entity';

@Entity('Acorde')
@Index(['nombreCompleto'])
export class Acorde {
  @PrimaryGeneratedColumn({ name: 'id_acorde' })
  id: number;

  @Column({ name: 'nota_raiz', length: 10 })
  notaRaiz: string;

  @Column({ name: 'calidad', length: 50 })
  calidad: string;

  @Column({ name: 'nombre_completo', length: 100 })
  nombreCompleto: string;

  @OneToMany(() => PosicionAcorde, (posicion) => posicion.acorde)
  posiciones: PosicionAcorde[];
}
