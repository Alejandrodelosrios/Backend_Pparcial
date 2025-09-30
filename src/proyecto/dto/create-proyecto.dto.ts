import { IsNotEmpty, IsOptional, IsString, IsUUID } from "class-validator";

export class CreateProyectoDto {

 @IsNotEmpty()
 @IsString()    
 titulo:string;

 @IsOptional()
 @IsString()
 descripcion?:string;

 @IsUUID()
 @IsNotEmpty()
 id_usuario:string;
}