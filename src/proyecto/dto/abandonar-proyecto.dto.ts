import { IsNotEmpty, IsUUID } from "class-validator";

export class AbandonarProyectoDTO{
 
 @IsUUID()
 @IsNotEmpty()
 id_usuario:string;
 
 @IsUUID()
 @IsNotEmpty()
 id_proyecto:string;
 
}