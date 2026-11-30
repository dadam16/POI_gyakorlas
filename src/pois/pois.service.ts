import { Injectable } from '@nestjs/common';
import { CreatePoisDto } from './dto/create-pois.dto.js';
import { UpdatePoisDto } from './dto/update-pois.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class PoisService {

  constructor(private readonly db:PrismaService){}

  create(createPoisDto: CreatePoisDto) {
    return this.db.poi.create({
      data:createPoisDto
    })
  }
  

  findAll() {
    return this.db.poi.findMany({
      include: {
        type:true,
        town:false,
  },
    });
  }

  findOne(id: number) {
    return this.db.poi.findUniqueOrThrow({
      where:{id},
      include:{
        type:true
      },
    });
  }

  update(id: number, updatePoisDto: UpdatePoisDto) {
    return `This action updates a #${id} pois`;
  }

  remove(id: number) {
    return `This action removes a #${id} pois`;
  }
}
