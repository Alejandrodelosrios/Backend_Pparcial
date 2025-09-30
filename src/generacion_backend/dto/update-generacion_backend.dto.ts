import { PartialType } from '@nestjs/mapped-types';
import { CreateGeneracionBackendDto } from './create-generacion_backend.dto';

export class UpdateGeneracionBackendDto extends PartialType(CreateGeneracionBackendDto) {
  id: number;
}
