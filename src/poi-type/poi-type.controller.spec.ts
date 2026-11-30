import { Test, TestingModule } from '@nestjs/testing';
import { PoiTypeController } from './poi-type.controller.js';
import { PoiTypeService } from './poi-type.service.js';

describe('PoiTypeController', () => {
  let controller: PoiTypeController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PoiTypeController],
      providers: [PoiTypeService],
    }).compile();

    controller = module.get<PoiTypeController>(PoiTypeController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
