import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { UsuarioService } from './usuario.service';
import { UsuarioGateway } from './usuario.gateway';
import { SupabaseModule } from 'src/config/supabase.module';
import  {ListaNegraTokenService} from './lista_negra_token.service'
import * as dotenv from 'dotenv';

 dotenv.config();
@Module({
  imports: [
    SupabaseModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: process.env.JWT_EXPIRES_IN || '3600s' },
    }),
  ],
  providers: [
    UsuarioGateway,
    UsuarioService,
    ListaNegraTokenService
  ],
  exports: [UsuarioService],
})
export class UsuarioModule {}
