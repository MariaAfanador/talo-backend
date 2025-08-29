import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { States } from '@/database/entities/states.entity';
import { StatesRepository } from './repositories/states.repository';
import { StatesService } from './services/states.service';
import { StatesController } from './controllers/states.controller';

@Module({
  imports: [TypeOrmModule.forFeature([States])],
  controllers: [StatesController],
  providers: [StatesService, StatesRepository],
  exports: [StatesService, StatesRepository],
})
export class StatesModule {}
