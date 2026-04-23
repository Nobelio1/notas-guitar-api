import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, Index } from 'typeorm';
import { Acorde } from './acorde.entity';

@Entity('Posicion_Acorde')
@Index('idx_patron_cuerdas', ['cuerda6', 'cuerda5', 'cuerda4', 'cuerda3', 'cuerda2', 'cuerda1'])
export class PosicionAcorde {
  @PrimaryGeneratedColumn({ name: 'id_posicion' })
  id: number;

  @Column({ name: 'id_acorde' })
  idAcorde: number;

  @Column({ name: 'traste_base', default: 0 })
  trasteBase: number;

  @Column({ name: 'cuerda_6', comment: '-1: X, 0: Abierta, >0: Traste' })
  cuerda6: number;

  @Column({ name: 'cuerda_5' })
  cuerda5: number;

  @Column({ name: 'cuerda_4' })
  cuerda4: number;

  @Column({ name: 'cuerda_3' })
  cuerda3: number;

  @Column({ name: 'cuerda_2' })
  cuerda2: number;

  @Column({ name: 'cuerda_1' })
  cuerda1: number;

  @ManyToOne(() => Acorde, (acorde) => acorde.posiciones, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_acorde' })
  acorde: Acorde;
}
