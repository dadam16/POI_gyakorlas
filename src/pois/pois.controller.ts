import { Controller, Get, Post, Body, Patch, Param, Delete, NotFoundException } from '@nestjs/common';
import { PoisService } from './pois.service.js';
import { CreatePoisDto } from './dto/create-pois.dto.js';
import { UpdatePoisDto } from './dto/update-pois.dto.js';

@Controller('pois')
export class PoisController {
  constructor(private readonly poisService: PoisService) {}

  @Post()
  create(@Body() createPoisDto: CreatePoisDto) {
    return this.poisService.create(createPoisDto);
  }

  @Get()
  findAll() {
    return this.poisService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    try {
          return await this.poisService.findOne(+id);      
        } catch (error) {
          throw new NotFoundException("No town with this id")
        }
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePoisDto: UpdatePoisDto) {
    return this.poisService.update(+id, updatePoisDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.poisService.remove(+id);
  }
}
