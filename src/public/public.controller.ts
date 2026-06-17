import { Controller, Get } from '@nestjs/common';
import { ServicesService } from '../services/services.service';
import { ApiTags, ApiOperation, ApiOkResponse } from '@nestjs/swagger';

@ApiTags('Public')
@Controller('public')
export class PublicController {
  constructor(private readonly servicesService: ServicesService) {}

  @Get('services')
  @ApiOperation({ summary: 'Ver todos los servicios disponibles (sin token)' })
  @ApiOkResponse({
    description: 'Lista de servicios con título, categoría, precio y freelancer',
  })
  findAll() {
    return this.servicesService.findAll();
  }
}