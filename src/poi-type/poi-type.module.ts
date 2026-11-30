import { Module } from '@nestjs/common';
import { PoiTypeService } from './poi-type.service.js';
import { PoiTypeController } from './poi-type.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [PoiTypeController],
  providers: [PoiTypeService],
})
export class PoiTypeModule {}
