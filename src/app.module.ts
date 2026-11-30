import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConfigModule } from '@nestjs/config';
import { PoisModule } from './pois/pois.module.js';
import { TownsModule } from './towns/towns.module.js';
import { PoiTypeModule } from './poi-type/poi-type.module.js';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), PoisModule, TownsModule, PoiTypeModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
