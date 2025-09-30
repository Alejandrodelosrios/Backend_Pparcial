import { Injectable } from '@nestjs/common';
import { CreateListaNegraTokenDto } from './dto/create-lista_negra_token.dto';
import { SupabaseService } from 'src/config/supabase.client';

@Injectable()
export class ListaNegraTokenService {
  constructor(private readonly supabase: SupabaseService) {}

  // 🔹 Guardar un token en la blacklist
  async addToken(dto:CreateListaNegraTokenDto) {
    const { data, error } = await this.supabase.client
      .from('lista_negra_token')
      .insert([{ 
        id_usuario:dto.id_usuario,
        token:dto.token,
        fecha_creacion:new Date(),
      }]);

    if (error) {
      throw new Error(`Error guardando token en Lista_Negra_Token: ${error.message}`);
    }

    return data;
  }
}