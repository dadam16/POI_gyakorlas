import { Injectable } from '@nestjs/common';
import { CreatePoiTypeDto } from './dto/create-poi-type.dto.js';
import { UpdatePoiTypeDto } from './dto/update-poi-type.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class PoiTypeService {

  constructor(private readonly db:PrismaService){}

  create(createPoiTypeDto: CreatePoiTypeDto) {
    return this.db.poiType.create({
      data:createPoiTypeDto
    });
  }

  findAll() {
    return this.db.poiType.findMany();
  }

  findOne(id: number) {
    return this.db.poiType.findUniqueOrThrow({
      where:{
        id
      }
    });
  }

  update(id: number, updatePoiTypeDto: UpdatePoiTypeDto) {
    return this.db.poiType.update({
      data:updatePoiTypeDto,
      where:{id}
    });
  }

  remove(id: number) {
    return this.db.poiType.delete({
      where:{id}
    });
  }
}
