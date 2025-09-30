import { Injectable } from '@nestjs/common';
import { SupabaseService } from 'src/config/supabase.client';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { LoginUsuarioDto } from "./dto/login_usuario.dto"
import { Usuario } from './entities/usuario.entity';
import * as bcrypt from 'bcrypt'
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UsuarioService {
  constructor(
    private readonly supabase: SupabaseService,
    private readonly jwtService: JwtService,
  ){}

  //registrar usuarios
  async create(createUsuarioDto: CreateUsuarioDto): Promise<{ usuario: Usuario; token: string}>{
    //encriptar la contraseña
    const hashedPassword= await bcrypt.hash(createUsuarioDto.contraseña,10);
    //insertar el usuario a supabase
    const { data,error } = await this.supabase.client
    .from('usuario')
    .insert([{
      ...createUsuarioDto,
      contraseña: hashedPassword,
      fecha_creacion: new Date(),     
    }])
    .select()
    .single();

    if(error) throw new Error(error.message);

    const usuario = data as Usuario;

    //generar el JWT
    const token = this.jwtService.sign({sub: usuario.id,correo: usuario.correo});

    return { usuario, token };
  }
  
  // login
  async login(loginDto: LoginUsuarioDto): Promise<{usuario: Usuario; token: string}>{
   const {correo, contraseña } = loginDto;
   
   //buscamos usuarios por su correo
   const {data, error } = await this.supabase.client
   .from('usuario')
   .select('*')
   .eq('correo',correo)
   .single();

   if(error || !data) throw new Error("Usuario no encontrado");

   const usuario = data as Usuario;

   //verificamos la contraseña
   const isMatch = await bcrypt.compare(contraseña,usuario.contraseña);

   if(!isMatch) throw new Error("contraseña incorrecta")
   
   const { error: updateError } = await this.supabase.client
    .from("usuario")
    .update({ ultimo_acceso: null })
    .eq("id", usuario.id);
   
    if (updateError) throw new Error(`Error limpiando último acceso: ${updateError.message}`); 

    //generamos el JWT
   const token = this.jwtService.sign({sub: usuario.id,correo: usuario.correo});
   
   return { usuario, token}
  }

  async findOne(id: string): Promise<Usuario | null>{
    const { data, error } = await this.supabase.client
     .from('usuario')
     .select('*')
     .eq('id',id)
     .single();
     
     if(error) return null;

    return data as Usuario;
  }

  async updateUltimoAcceso(id:string): Promise<Usuario>{
   const {data, error} = await this.supabase.client
   .from('usuario')
   .update({ultimo_acceso: new Date()})
   .eq('id',id)
   .select()
   .single();
   
   if(error) throw new Error(error.message);

   return data as Usuario;
  }
}