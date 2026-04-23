import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AcordesController } from './acordes.controller';
import { AcordesService } from './acordes.service';
import { Acorde } from '../database/entities/acorde.entity';
import { PosicionAcorde } from '../database/entities/posicion-acorde.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Acorde, PosicionAcorde])],
  controllers: [AcordesController],
  providers: [AcordesService]
})
export class AcordesModule {}
