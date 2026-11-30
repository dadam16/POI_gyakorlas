import { Test, TestingModule } from '@nestjs/testing';
import { PoiTypeService } from './poi-type.service.js';

describe('PoiTypeService', () => {
  let service: PoiTypeService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PoiTypeService],
    }).compile();

    service = module.get<PoiTypeService>(PoiTypeService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
