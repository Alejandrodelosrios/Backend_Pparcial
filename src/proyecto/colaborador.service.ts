import { Injectable } from '@nestjs/common';
import { SupabaseService } from "src/config/supabase.client";
import { CreateColaboradorDTO } from './dto/create-colaborador.dto';
import { Colaborador } from './entities/colaborador.entity';
import { AbandonarProyectoDTO } from './dto/abandonar-proyecto.dto';
import { ProyectoService } from './proyecto.service';

@Injectable()
export class ColaboradorService{
 
 constructor(
  private readonly supabase:SupabaseService,
  private readonly proyecto: ProyectoService
 ){}

 public async create(createColaboradorDTO:CreateColaboradorDTO):Promise<Colaborador> {
  // primero haremos una validaciones
  const  proyecto = await this.proyecto.validarCodigo(createColaboradorDTO.codigo_verificacion);
  if (!proyecto) throw new Error("El código de verificación no existe");
  const {data: existente, error: errorExistente } = await this.supabase.client
  .from("colaborador")
  .select("*")
  .eq("id_usuario", createColaboradorDTO.id_usuario)
  .eq("id_proyecto",proyecto.id)
  .maybeSingle();

  if(errorExistente) throw new Error(`Error verificando colaborador: ${errorExistente.message}`);
  if (existente) throw new Error("El usuario ya es colaborador en este proyecto");

  //insertaamos el colaborador
  const {data,error} = await this.supabase.client
  .from("colaborador")
  .insert([{
     rol:createColaboradorDTO.rol,
     fecha_union:new Date(),
     id_usuario: createColaboradorDTO.id_usuario,
     id_proyecto: proyecto.id
    },
  ])
  .select()
  .single()

  if (error) throw new Error(`Error creando colaborador: ${error.message}`);

  return data as Colaborador;
 } 

 public async findByProyecto(idProyecto:string): Promise<Colaborador[]> {
  
  const {data,error} = await this.supabase.client
  .from("colaborador")
  .select("*")
  .eq("id_proyecto",idProyecto)
  .single()

  if(error) throw new Error("Error obteniendo colaboradores: ${error.message}");

  return data as Colaborador[];
 }
 
 public async remove(abandonarProyectoDTO:AbandonarProyectoDTO):Promise<Boolean>{
  const {error} = await this.supabase.client
  .from("colaborador")
  .delete()
  .eq("id_usuario",abandonarProyectoDTO.id_usuario)
  .eq("id_proyecto",abandonarProyectoDTO.id_proyecto);
  
  if(error) throw new Error('Error al abandonar proyecto: ${error.message}')
  return true;
 }

}