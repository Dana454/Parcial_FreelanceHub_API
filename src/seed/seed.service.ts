import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/user.entity';

@Injectable()
export class SeedService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  async seed() {
    console.log('Ejecutando seed...'); 
    const count = await this.userRepo.count();
    console.log(`Usuarios en BD: ${count}`);

    if (count === 0) {
      const users = this.userRepo.create([
        { name: 'Harry Styles', email: 'harry@example.com', password: '12345' },
        { name: 'Zayn Malik', email: 'zayn@example.com', password: '12345' },
      ]);
      await this.userRepo.save(users);
      console.log('Seed ejecutado: usuarios creados');
    } else {
      console.log('Seed omitido: ya existen usuarios');
    }
  }
}
