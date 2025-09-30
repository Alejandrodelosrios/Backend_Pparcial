import { Module } from '@nestjs/common';
import { ClaseService } from './clase.service';
import { ClaseGateway } from './clase.gateway';
import { SupabaseModule } from 'src/config/supabase.module';

@Module({
  imports:[SupabaseModule],
  providers: [ClaseGateway, ClaseService],
   exports:[ClaseService]
})
export class DiagramaModule {}
