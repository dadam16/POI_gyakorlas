import { PartialType } from '@nestjs/mapped-types';
import { CreatePoiTypeDto } from './create-poi-type.dto.js';

export class UpdatePoiTypeDto extends PartialType(CreatePoiTypeDto) {}
