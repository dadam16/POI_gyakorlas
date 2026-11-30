import { Controller, Get, Post, Body, Patch, Param, Delete, NotFoundException } from '@nestjs/common';
import { PoiTypeService } from './poi-type.service.js';
import { CreatePoiTypeDto } from './dto/create-poi-type.dto.js';
import { UpdatePoiTypeDto } from './dto/update-poi-type.dto.js';

@Controller('poi-type')
export class PoiTypeController {
  constructor(private readonly poiTypeService: PoiTypeService) {}

  @Post()
  create(@Body() createPoiTypeDto: CreatePoiTypeDto) {
    return this.poiTypeService.create(createPoiTypeDto);
  }

  @Get()
  findAll() {
    return this.poiTypeService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    try {
      return await this.poiTypeService.findOne(+id);      
    } catch (error) {
      throw new NotFoundException("No town with this id")
    }
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updatePoiTypeDto: UpdatePoiTypeDto) {
    try {
      return this.poiTypeService.update(+id, updatePoiTypeDto);
    } catch (error) {
       throw new NotFoundException("No town with this id")
    }
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    try {
          return this.poiTypeService.remove(+id);
        } catch (error) {
          throw new NotFoundException("No town with this id")
        }
  }
}
