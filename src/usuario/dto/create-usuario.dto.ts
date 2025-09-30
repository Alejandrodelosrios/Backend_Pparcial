import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateUsuarioDto {
 @IsNotEmpty()
 @IsString()
 nombre: string;
 
 @IsNotEmpty()
 @IsEmail()
 correo: string;

 @IsNotEmpty()
 @IsString()
 @MinLength(8)
 contraseña: string;
}
