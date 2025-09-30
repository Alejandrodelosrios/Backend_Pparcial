import { Injectable } from '@nestjs/common';
import { CreateProyectoDto } from './dto/create-proyecto.dto';
import { UpdateProyectoDto } from './dto/update-proyecto.dto';
import { SupabaseService } from 'src/config/supabase.client';
import { Proyecto } from './entities/proyecto.entity';

@Injectable()
export class ProyectoService {
  constructor(private readonly supabase:SupabaseService){}

  //crear de un proyecto
   async create(createProyectoDto: CreateProyectoDto):Promise<Proyecto> {

    const codigoUnico = await this.generateCodigo();
    const {data,error} = await this.supabase.client
    .from('proyecto')
    .insert([
     {
      titulo: createProyectoDto.titulo,
      descripcion: createProyectoDto.descripcion,
      codigo_verificacion: codigoUnico,
      fecha_creacion: new Date(),
      id_usuario: createProyectoDto.id_usuario,
     }
    ])
    .select()
    .single();

    if(error) throw new Error(`Error creando proyecto: ${error.message}`);

    return data as Proyecto;  
  }
  
  // traer todos los proyectos de un usuario  
   async findByUsuario(idUsuario:string):Promise<Proyecto[]> {
    
    const {data,error} = await this.supabase.client
    .from('proyecto')
    .select('*')
    .eq('id_usuario',idUsuario);

    if(error) throw new Error(`Error obteniendo proyectos: ${error.message}`);

    return (data ?? []) as Proyecto[];
  }

  // obtener un proyecto por id 
  async findOne(id:string):Promise<Proyecto> {
    const {data,error} = await this.supabase.client
    .from('proyecto')
    .select('*')
    .eq('id',id)
    .single()
    
    if(error) throw new Error(`Error obteniendo proyecto: ${error.message}`);

    return data as Proyecto; 
  }

  //actualizar un proyecto
  async update(id: string, updateProyectoDto: UpdateProyectoDto):Promise<Proyecto>{

    const {data,error} = await this.supabase.client
    .from('proyecto')
    .update({
      ...updateProyectoDto,
      fecha_actualizacion: new Date(),
    })
    .eq('id',id)
    .select()
    .single();

    if(error) throw new Error(`Error actualizando proyecto: ${error.message}`);

    return data as Proyecto; 
  }

  //eliminar proyecto 
   async remove(id: string):Promise<Boolean> {
    const {data,error} = await this.supabase.client
    .from('proyecto')
    .delete()
    .eq('id',id);

    if(error) throw new Error(`Error eliminando proyecto: ${error.message}`);
    return true;
  }

  // funcion para generar el codigo de verificacion unico
  private async generateCodigo(): Promise<string>{
    let codigo:string;
    let exists =true;
    do{
     codigo= Math.random().toString(36).substring(2,10).toUpperCase(); 
     const {data,error} = await this.supabase.client
     .from('proyecto')
     .select('id')
     .eq('codigo_verificacion',codigo)
     .limit(1);

     exists = !!(data && data.length>0)
    }while(exists);
     return codigo;
  }
  
  public async validarCodigo(codigoIntroducido:string):Promise<Proyecto| null>{
   const {data: proyecto,error} = await this.supabase.client
   .from('proyecto')
   .select('*')
   .eq('codigo_verificacion',codigoIntroducido)
   .single();
   
   if(error){
     console.log("Error al validar codigo:", error.message);
     return null;
   }
   return proyecto ?? null;
  }
}