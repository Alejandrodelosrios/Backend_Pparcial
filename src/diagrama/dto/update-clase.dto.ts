import { IsObject, IsOptional, IsString } from "class-validator";

export class UpdateClaseDto {
  @IsString()
  @IsOptional()
  nombre?: string;

  @IsObject()
  @IsOptional()
  json_definicion?: object;

  @IsObject()
  @IsOptional()
  relaciones?: object;
}