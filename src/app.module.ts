import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { Acorde } from './database/entities/acorde.entity';
import { Usuario } from './database/entities/usuario.entity';
import { PosicionAcorde } from './database/entities/posicion-acorde.entity';
import { AcordeFavorito } from './database/entities/acorde-favorito.entity';
import { AcordesModule } from './acordes/acordes.module';
import { FavoritosModule } from './favoritos/favoritos.module';
import { UsuariosModule } from './usuarios/usuarios.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_DATABASE'),
        entities: [Acorde, Usuario, PosicionAcorde, AcordeFavorito],
        synchronize: true,
      }),
    }),
    TypeOrmModule.forFeature([Acorde, Usuario, PosicionAcorde, AcordeFavorito]),
    AcordesModule,
    FavoritosModule,
    UsuariosModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
