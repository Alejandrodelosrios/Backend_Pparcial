import { IsNotEmpty, IsString, IsUUID } from "class-validator";

export class CreateColaboradorDTO{
 
 @IsNotEmpty()
 @IsString()
 codigo_verificacion:string   
    
 @IsUUID()
 @IsNotEmpty()
 id_usuario:string;

  @IsNotEmpty()
  @IsString()
 rol: string;
}