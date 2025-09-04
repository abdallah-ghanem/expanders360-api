import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './users.service';
import { User } from './user.entity';
import { Client } from '../clients/clients.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, Client])],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
