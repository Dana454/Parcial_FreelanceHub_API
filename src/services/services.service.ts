import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Service } from './service.entity';
import { CreateServiceDto } from './dto/create-service.dto';
import { User } from '../users/user.entity';
import { NotFoundException } from '@nestjs/common';

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(Service)
    private readonly serviceRepo: Repository<Service>,
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  async create(dto: CreateServiceDto, userId: number): Promise<Service> {
    const provider = await this.userRepo.findOne({ where: { id: userId } });
    if (!provider) {
      throw new NotFoundException('Usuario no encontrado'); 
    }
    const service = this.serviceRepo.create({ ...dto, provider });
    return this.serviceRepo.save(service);
  }

  async findAll(): Promise<any[]> {
    const services = await this.serviceRepo.find();
    return services.map((s) => ({
      id: s.id,
      title: s.title,
      category: s.category,
      price: s.price,
      freelancer: s.provider?.name,
    }));
  }
}