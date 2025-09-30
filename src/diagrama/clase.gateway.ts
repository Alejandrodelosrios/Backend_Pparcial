import { WebSocketGateway, SubscribeMessage, MessageBody } from '@nestjs/websockets';
import { ClaseService } from './clase.service';
import { CreateClaseDto } from './dto/create-clase.dto';
import { UpdateClaseDto } from './dto/update-clase.dto';

@WebSocketGateway({
  cors: true,
  namespace: "clases"
})

export class ClaseGateway {
  constructor(private readonly claseService: ClaseService) {}

  @SubscribeMessage('createClase')
  async create(@MessageBody() createClaseDto: CreateClaseDto) {
   try{ 
     const clase = this.claseService.create(createClaseDto);
      return {success:true, clase};
   }catch(error){
     return{ success:false,message:error.message}; 
   }
  }

  @SubscribeMessage('findByProyecto')
  async findByProyecto(@MessageBody() idProyecto:string) {
   try{ 
    const clases = this.claseService.findByProyecto(idProyecto);
    return {success:true,clases};
   }catch(error){
     return {success:false,message:error.message};
   }
  }

  @SubscribeMessage('updateClase')
  async update(@MessageBody() id:string,updateClaseDto: UpdateClaseDto){
   try{ 
     const clase = await this.claseService.update(id,updateClaseDto); 
    return {success:true,clase};
   }catch(error){
    return {success:false,message:error.message};
   }
  }

  @SubscribeMessage('removeClase')
  async remove(@MessageBody() id: string) {
   try{
     await this.claseService.remove(id); 
    return {success: true, message:'Proyecto eliminado correctamente'};
  }catch(error){
    return {success:false, message: error.message};
   }
  }
}