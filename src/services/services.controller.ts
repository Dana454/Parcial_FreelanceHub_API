import { Controller, Post, Body, UseGuards, Req } from '@nestjs/common';
import { ServicesService } from './services.service';
import { CreateServiceDto } from './dto/create-service.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
  ApiCreatedResponse,
} from '@nestjs/swagger';

@ApiTags('Services')
@Controller('services')
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Publicar un nuevo servicio (requiere JWT)' })
  @ApiCreatedResponse({ description: 'Servicio creado exitosamente' })
  create(@Body() dto: CreateServiceDto, @Req() req: any) {
    
    const userId = req.user.id;
    return this.servicesService.create(dto, userId);
  }
}