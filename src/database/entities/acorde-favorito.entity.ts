import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, Unique } from 'typeorm';
import { Usuario } from './usuario.entity';
import { PosicionAcorde } from './posicion-acorde.entity';

@Entity('Acorde_Favorito')
@Unique('uq_usuario_posicion', ['idUsuario', 'idPosicion'])
export class AcordeFavorito {
  @PrimaryGeneratedColumn({ name: 'id_favorito' })
  id: number;

  @Column({ name: 'id_usuario' })
  idUsuario: number;

  @Column({ name: 'id_posicion' })
  idPosicion: number;

  @CreateDateColumn({ name: 'fecha_guardado' })
  fechaGuardado: Date;

  @ManyToOne(() => Usuario, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_usuario' })
  usuario: Usuario;

  @ManyToOne(() => PosicionAcorde, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_posicion' })
  posicion: PosicionAcorde;
}
