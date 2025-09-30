import { IsNotEmpty, IsUUID, IsString } from 'class-validator';

export class CreateListaNegraTokenDto {
  @IsUUID()
  @IsNotEmpty()
  id_usuario: string;

  @IsString()
  @IsNotEmpty()
  token: string;
}
