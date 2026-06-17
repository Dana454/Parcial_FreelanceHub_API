import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Service } from '../services/service.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @ApiProperty({ example: 'harry@example.com' })
  @Column({ unique: true })
  email!: string;

  @ApiProperty({ example: 'Harry Styles' })
  @Column()
  name!: string;

  @Column()
  password!: string;

  @OneToMany(() => Service, (service) => service.provider)
  services!: Service[];
}