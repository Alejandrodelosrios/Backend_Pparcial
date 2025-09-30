import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { UsuarioModule } from './usuario/usuario.module';
import { ProyectoModule } from './proyecto/proyecto.module';
import { DiagramaModule } from './diagrama/diagrama.module';
import { GeneracionBackendModule } from './generacion_backend/generacion_backend.module';
import { SupabaseService } from './config/supabase.client';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    UsuarioModule,
    ProyectoModule,
    DiagramaModule,
    GeneracionBackendModule
  ],
  controllers: [],
  providers: [SupabaseService],
  exports: [SupabaseService],
})
export class AppModule {}