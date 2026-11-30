import { Injectable } from '@nestjs/common';
import { CreateTownDto } from './dto/create-town.dto.js';
import { UpdateTownDto } from './dto/update-town.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { PoiType } from '../poi-type/entities/poi-type.entity.js';

@Injectable()
export class TownsService {

  constructor(private readonly db:PrismaService){}

  create(createTownDto: CreateTownDto) {
    return this.db.town.create({
      data:createTownDto
    });
  }

  findAll() {
    return this.db.town.findMany();
  }

  findOne(id: number) {
    return this.db.town.findUniqueOrThrow({
      where:{
        id
      },
      include:{
        pois:true
      }
        
        
      
    });
  }

  update(id: number, updateTownDto: UpdateTownDto) {
    return this.db.town.update({
      data:updateTownDto,
      where:{id}
    })
  }

  remove(id: number) {
    return this.db.town.delete({
      where:{id}
    });
  }
}
