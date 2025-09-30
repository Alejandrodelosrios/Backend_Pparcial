import { IsOptional, IsString } from "class-validator";

export class UpdateProyectoDto{
 
 @IsOptional()
 @IsString()
 titulo?:string;
 
 @IsOptional()
 @IsString()
 descripcion?:string;

}
