import { WebSocketGateway, SubscribeMessage, MessageBody } from '@nestjs/websockets';
import { ProyectoService } from './proyecto.service';
import { CreateProyectoDto } from './dto/create-proyecto.dto';
import { UpdateProyectoDto } from './dto/update-proyecto.dto';

@WebSocketGateway({
   cors: {origin: '*'},
   namespace: 'proyectos',
})

export class ProyectoGateway {
  constructor(private readonly proyectoService: ProyectoService) {}

  @SubscribeMessage('createProyecto')
  async create(@MessageBody() createProyectoDto: CreateProyectoDto) {
   try{
    const proyecto = await this.proyectoService.create(createProyectoDto);
    return {success:true,proyecto};
   }catch(error){ 
    return {success:false,message:error.message};
   }
  }

  @SubscribeMessage('findProyectosByUsuario')
  async findByUsuario(@MessageBody() idUsuario:string) {
   try{
    const proyecto = await this.proyectoService.findByUsuario(idUsuario);
    return {success: true, proyecto}
   }catch(error){
     return {success:false, message: error.message};
   }
  } 

  @SubscribeMessage('findOneProyecto')
   async findOne(@MessageBody() id: string) {
    try {
     const proyecto = await this.proyectoService.findOne(id);
     return {success: true, proyecto}; 
    }catch(error){
     return {success: false, message: error.message};
    }
  }

  @SubscribeMessage('updateProyecto')
   async update(@MessageBody() data:{id:string,updateProyectoDto: UpdateProyectoDto}) {
    try{
     const proyecto = await this.proyectoService.update(data.id,data.updateProyectoDto);
     return {success: true, data: proyecto};
    }catch(error){
      return {success: false, message: error.message};
    }
  }

  @SubscribeMessage('removeProyecto')
   async remove(@MessageBody() id: string) {
    try{
     await this.proyectoService.remove(id)
     return {success: true, message:'Proyecto eliminado correctamente'};
    }catch(error){
      return {success: false, message: error.message}; 
    }
  }
}