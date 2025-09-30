import { WebSocketGateway, SubscribeMessage, MessageBody } from '@nestjs/websockets';
import { GeneracionBackendService } from './generacion_backend.service';
import { CreateGeneracionBackendDto } from './dto/create-generacion_backend.dto';
import { UpdateGeneracionBackendDto } from './dto/update-generacion_backend.dto';

@WebSocketGateway()
export class GeneracionBackendGateway {
  constructor(private readonly generacionBackendService: GeneracionBackendService) {}

  @SubscribeMessage('createGeneracionBackend')
  create(@MessageBody() createGeneracionBackendDto: CreateGeneracionBackendDto) {
    return this.generacionBackendService.create(createGeneracionBackendDto);
  }

  @SubscribeMessage('findAllGeneracionBackend')
  findAll() {
    return this.generacionBackendService.findAll();
  }

  @SubscribeMessage('findOneGeneracionBackend')
  findOne(@MessageBody() id: number) {
    return this.generacionBackendService.findOne(id);
  }

  @SubscribeMessage('updateGeneracionBackend')
  update(@MessageBody() updateGeneracionBackendDto: UpdateGeneracionBackendDto) {
    return this.generacionBackendService.update(updateGeneracionBackendDto.id, updateGeneracionBackendDto);
  }

  @SubscribeMessage('removeGeneracionBackend')
  remove(@MessageBody() id: number) {
    return this.generacionBackendService.remove(id);
  }
}
