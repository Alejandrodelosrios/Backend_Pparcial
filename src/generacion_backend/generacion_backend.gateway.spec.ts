import { Test, TestingModule } from '@nestjs/testing';
import { GeneracionBackendGateway } from './generacion_backend.gateway';
import { GeneracionBackendService } from './generacion_backend.service';

describe('GeneracionBackendGateway', () => {
  let gateway: GeneracionBackendGateway;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GeneracionBackendGateway, GeneracionBackendService],
    }).compile();

    gateway = module.get<GeneracionBackendGateway>(GeneracionBackendGateway);
  });

  it('should be defined', () => {
    expect(gateway).toBeDefined();
  });
});
