import { Injectable } from '@nestjs/common';
import { CreateClaseDto } from './dto/create-clase.dto';
import { UpdateClaseDto } from './dto/update-clase.dto';
import { SupabaseService } from "src/config/supabase.client";
import { Clase } from './entities/clase.entity';

@Injectable()
export class ClaseService {
  constructor(private readonly supabase:SupabaseService){}

  async create(createClaseDto: CreateClaseDto):Promise<Clase>{
    const {data,error} = await this.supabase.client
    .from("clase")
    .insert([{
      nombre:createClaseDto.nombre,
      json_definicion:createClaseDto.json_definicion,
      relaciones:createClaseDto.relaciones,
      id_proyecto: createClaseDto.id_proyecto 
    }])
    .select()
    .single();

    if(error) throw new Error(error.message);

    return data as Clase;
  }

  async findByProyecto(id_proyecto):Promise<Clase[]>{
    const {data,error} = await this.supabase.client
    .from("clase")
    .select("*")
    .eq("id_proyeto",id_proyecto)
    .select()
    .order("fecha_creacion",{ascending: true});

    if(error) throw new Error(error.message);
    return data as Clase[];
  }

  async update(id: string, updateClaseDto: UpdateClaseDto):Promise<Clase>{
    const {data,error} = await this.supabase.client
    .from("clase")
    .update(updateClaseDto)
    .eq("id",id)
    .select()
    .single();
    
    if(error) throw new Error(error.message); 
    return data as Clase;
  }

  async remove(id: string):Promise<Boolean>{
    const {error} = await this.supabase.client
    .from("clase")
    .delete()
    .eq("id",id);
    
    if(error) throw new Error(error.message);
    return true;
  }
}