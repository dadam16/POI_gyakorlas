import { Injectable } from '@nestjs/common';
import { CreateTownDto } from './dto/create-town.dto.js';
import { UpdateTownDto } from './dto/update-town.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class TownsService {

  constructor(private readonly db:PrismaService){}

  getAllTown(){
    return this.db.town.findMany()
  }



  create(createTownDto: CreateTownDto) {
    return 'This action adds a new town';
  }

  findAll() {
    return this.db.town.findMany();
  }

  findOne(id: number) {
    return `This action returns a #${id} town`;
  }

  update(id: number, updateTownDto: UpdateTownDto) {
    return `This action updates a #${id} town`;
  }

  remove(id: number) {
    return `This action removes a #${id} town`;
  }
}
