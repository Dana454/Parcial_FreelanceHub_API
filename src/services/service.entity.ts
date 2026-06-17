import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from '../users/user.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class Service {
  @PrimaryGeneratedColumn()
  id!: number;

  @ApiProperty({ example: 'Diseño de logo profesional' })
  @Column()
  title!: string;

  @ApiProperty({ example: 'Diseño' })
  @Column()
  category!: string;

  @ApiProperty({ example: 'Incluye 3 propuestas y revisiones ilimitadas' })
  @Column()
  description!: string;

  @ApiProperty({ example: 150 })
  @Column('decimal')
  price!: number;
 
  @ManyToOne(() => User, (user) => user.services, { eager: true })
  provider!: User;
}