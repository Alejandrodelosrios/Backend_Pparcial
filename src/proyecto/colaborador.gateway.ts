import { WebSocketGateway, SubscribeMessage, MessageBody } from '@nestjs/websockets';
import { CreateColaboradorDTO } from './dto/create-colaborador.dto';
import { AbandonarProyectoDTO } from './dto/abandonar-proyecto.dto';
import { ColaboradorService } from './colaborador.service';

@WebSocketGateway({
   cors: {origin: '*'},
   namespace: 'colaboradores',
})

export class ColaboradorGateway{
 constructor(private readonly colaboradorService:ColaboradorService){}

 @SubscribeMessage('createColaborador')
   async create(@MessageBody() createColaboradorDTO:CreateColaboradorDTO) {
    try{
     const colaborador = await this.colaboradorService.create(createColaboradorDTO);
     return {success: true, colaborador};
    }catch(error){
      return {success: false,message: error.message}; 
    } 
   }

   @SubscribeMessage('findColaboradoresByProyecto')
   async findByProyecto(@MessageBody() idProyecto:string) {
    try{
     const colaboradores = await this.colaboradorService.findByProyecto(idProyecto);
     return {success: true, colaboradores}; 
    }catch(error){
      return {success:false,message:error.message};
    }
   }
   
   @SubscribeMessage('removeColaborador')
   async remove(@MessageBody() abandonarProyectoDTO:AbandonarProyectoDTO) {
    try {
      await this.colaboradorService.remove(abandonarProyectoDTO);
      return { success: true, message: 'Colaborador eliminado correctamente' };
    } catch (error) {
      return { success: false, message: error.message };
    }
  }    
}
