import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { ConfigService } from '@nestjs/config';
import { Injectable } from '@nestjs/common';

@Injectable()
export class SupabaseService {
  public client: SupabaseClient;

  constructor(private config: ConfigService) {
   const url = this.config.get<string>('SUPABASE_URL');
   const key = this.config.get<string>('SUPABASE_KEY');

   if (!url || !key) {
    throw new Error('Faltan variables de entorno de Supabase');
   }
   this.client = createClient(url, key);
  }
}