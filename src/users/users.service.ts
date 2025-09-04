import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { User, UserRole } from './user.entity';
import { Client } from '../clients/clients.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,

    @InjectRepository(Client)
    private clientsRepository: Repository<Client>, // ✅ إضافته
  ) {}

  async findByEmail(email: string) {
    return this.usersRepository.findOne({ where: { email } });
  }

  async findById(id: number) {
    return this.usersRepository.findOne({ where: { id } });
  }

  async createUser(payload: { name: string; email: string; password: string; role?: string }) {
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(payload.password, salt);

  const role = payload.role === 'admin' ? UserRole.ADMIN : UserRole.CLIENT;

  const user = this.usersRepository.create({
    name: payload.name,
    email: payload.email,
    password_hash: hash,
    role,
  });

  const savedUser = await this.usersRepository.save(user);

  if (savedUser.role === UserRole.CLIENT) {
    await this.createClientRecord(savedUser);
  }

  return savedUser;
}


  async createClient(payload: { name: string; email: string; password: string }) {
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(payload.password, salt);
    const user = this.usersRepository.create({
      name: payload.name,
      email: payload.email,
      password_hash: hash,
      role: UserRole.CLIENT,
    });
    const savedUser = await this.usersRepository.save(user);

    // ✅ بعد ما نحفظ اليوزر، أعمل سجل في clients
    await this.createClientRecord(savedUser);

    return savedUser;
  }

  async createClientRecord(user: User) {
    return this.clientsRepository.save({
      company_name: user.name,
      contact_email: user.email,
    });
  }

  async validatePassword(email: string, password: string) {
    const user = await this.findByEmail(email);
    if (!user) return null;
    const ok = await bcrypt.compare(password, user.password_hash);
    return ok ? user : null;
  }
}
