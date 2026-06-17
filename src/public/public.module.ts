import { Module } from '@nestjs/common';
import { PublicController } from './public.controller';
import { ServicesModule } from '../services/services.module';

@Module({
  imports: [ServicesModule],
  controllers: [PublicController],
})
export class PublicModule {}


// Asegúrate de tener PostgreSQL corriendo y crear la base de datos
// psql -U postgres -c "CREATE DATABASE freelancehub;"

// Instalar dependencias faltantes si es necesario
// npm install @nestjs/config

// Correr en desarrollo
// npm run start:dev


// Flujo de prueba en Swagger (/api)

// POST /auth/login → { "email": "john@example.com", "password": "1234" } → copia el access_token
// Click en Authorize en Swagger → pega el token
// POST /services → crea un servicio (token requerido)
// GET /public/services → ve todos los servicios (sin token)