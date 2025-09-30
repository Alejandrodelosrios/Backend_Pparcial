import { Module } from '@nestjs/common';
import { SupabaseService } from './supabase.client';

@Module({
  providers: [SupabaseService],
  exports: [SupabaseService], // <- muy importante
})
export class SupabaseModule {}
