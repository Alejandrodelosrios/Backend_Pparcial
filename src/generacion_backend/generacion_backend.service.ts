import { Injectable } from '@nestjs/common';
import { CreateGeneracionBackendDto } from './dto/create-generacion_backend.dto';
import { UpdateGeneracionBackendDto } from './dto/update-generacion_backend.dto';

@Injectable()
export class GeneracionBackendService {
  create(createGeneracionBackendDto: CreateGeneracionBackendDto) {
    return 'This action adds a new generacionBackend';
  }

  findAll() {
    return `This action returns all generacionBackend`;
  }

  findOne(id: number) {
    return `This action returns a #${id} generacionBackend`;
  }

  update(id: number, updateGeneracionBackendDto: UpdateGeneracionBackendDto) {
    return `This action updates a #${id} generacionBackend`;
  }

  remove(id: number) {
    return `This action removes a #${id} generacionBackend`;
  }
}
