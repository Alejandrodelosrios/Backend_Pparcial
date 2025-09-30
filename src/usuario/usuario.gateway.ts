import { WebSocketGateway, SubscribeMessage, MessageBody, ConnectedSocket } from '@nestjs/websockets';
import { Server } from 'socket.io';
import { UsuarioService } from './usuario.service';
import { ListaNegraTokenService } from './lista_negra_token.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { LoginUsuarioDto } from './dto/login_usuario.dto';

@WebSocketGateway({
  cors: {origin: '*'}, //permite conexion desde cualquier frontend
  namespace: 'usuarios', // opcional: agrupa todos los eventos de usuario
})

export class UsuarioGateway {
  constructor(
    private readonly usuarioService: UsuarioService,
    private readonly listaNegraTokenService: ListaNegraTokenService,
  ) {}

  @SubscribeMessage('createUsuario')
  async create(@MessageBody() createUsuarioDto: CreateUsuarioDto) {
     try{
      const user = await this.usuarioService.create(createUsuarioDto);
      return {success: true,user};
    }catch(error){
      return {success: false,message: error.message,};
    } 
  }

  @SubscribeMessage('login')
  async login(@MessageBody() loginDto:LoginUsuarioDto){
    try{
     const result = await this.usuarioService.login(loginDto);
     return {success: true, ...result}; 
    }catch(error){
      return {success: false,message: error.message};
     }  
   }

  @SubscribeMessage('findOneUsuario')
  async findOne(@MessageBody() id: string) {
    try{
     const user = await this.usuarioService.findOne(id);
     return {success: true,user};
    }catch(error){
      return {success: false,message: error.message};
    }  
  }
  // logout actualiza el ultimo acceso y guarda el token en la lista negra
  @SubscribeMessage('logout')
  async logout(@MessageBody() data: {idUsuario:string, token:string}){
   try{
    const {idUsuario, token} = data;
    //1 actualizar ultimo_acceso
    const usuario = await this.usuarioService.updateUltimoAcceso(idUsuario);

    //2 guardar el token en la lista negra
    await this.listaNegraTokenService.addToken({id_usuario:idUsuario,token,});
    return {success: true,message:'Sesion cerrada correctamente',usuario,}; 
   }catch(error){
     return {success: false, message: error.message};
   }
  } 
}