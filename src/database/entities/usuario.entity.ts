import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('Usuario')
export class Usuario {
  @PrimaryGeneratedColumn({ name: 'id_usuario' })
  id: number;

  @Column({ name: 'nombre', length: 100 })
  nombre: string;

  @Column({ name: 'correo_electronico', length: 150, unique: true })
  correoElectronico: string;

  @Column({ name: 'contrasena', length: 255 })
  contrasena: string;

  @CreateDateColumn({ name: 'fecha_registro' })
  fechaRegistro: Date;
}
