import { Controller, Get, Post, Body, Patch, Param, Delete, NotFoundException } from '@nestjs/common';
import { TownsService } from './towns.service.js';
import { CreateTownDto } from './dto/create-town.dto.js';
import { UpdateTownDto } from './dto/update-town.dto.js';

@Controller('towns')
export class TownsController {
  constructor(private readonly townsService: TownsService) {}

  

  @Post()
  create(@Body() createTownDto: CreateTownDto) {
    return this.townsService.create(createTownDto);
  }

  @Get()
  findAll() {
    return this.townsService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    try {
      return await this.townsService.findOne(+id);      
    } catch (error) {
      throw new NotFoundException("No town with this id")
    }

  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateTownDto: UpdateTownDto) {
    try {
      return this.townsService.update(+id, updateTownDto);
    } catch (error) {
       throw new NotFoundException("No town with this id")
    }
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    try {
      return this.townsService.remove(+id);
    } catch (error) {
      throw new NotFoundException("No town with this id")
    }
  }
}
