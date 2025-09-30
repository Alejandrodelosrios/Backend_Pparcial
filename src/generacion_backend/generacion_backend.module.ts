import { Module } from '@nestjs/common';
import { GeneracionBackendService } from './generacion_backend.service';
import { GeneracionBackendGateway } from './generacion_backend.gateway';

@Module({
  providers: [GeneracionBackendGateway, GeneracionBackendService],
})
export class GeneracionBackendModule {}
