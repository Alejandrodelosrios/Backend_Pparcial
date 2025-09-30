import { Test, TestingModule } from '@nestjs/testing';
import { GeneracionBackendService } from './generacion_backend.service';

describe('GeneracionBackendService', () => {
  let service: GeneracionBackendService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GeneracionBackendService],
    }).compile();

    service = module.get<GeneracionBackendService>(GeneracionBackendService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
