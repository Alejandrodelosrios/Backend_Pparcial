import { IsNotEmpty, IsUUID, IsString, IsObject, IsOptional } from "class-validator";

export class CreateClaseDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsObject()
  @IsNotEmpty()
  json_definicion: object;

  @IsObject()
  @IsOptional()
  relaciones?: object;

  @IsUUID()
  @IsNotEmpty()
  id_proyecto: string;
}