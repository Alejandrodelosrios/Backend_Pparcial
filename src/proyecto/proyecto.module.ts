import { Module } from '@nestjs/common';
import { ProyectoService } from './proyecto.service';
import { ProyectoGateway } from './proyecto.gateway';
import { SupabaseModule } from 'src/config/supabase.module';
import { ColaboradorService } from './colaborador.service';
import { ColaboradorGateway } from './colaborador.gateway';

@Module({
  imports:[SupabaseModule],
  providers: [ProyectoGateway, ProyectoService,ColaboradorService,ColaboradorGateway],
  exports:[ProyectoService]
})
export class ProyectoModule {}
