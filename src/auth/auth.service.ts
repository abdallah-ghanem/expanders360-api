import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { User, UserRole } from '../users/user.entity';  // ✅ import هنا

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
  const existing = await this.usersService.findByEmail(dto.email);
  if (existing) throw new UnauthorizedException('Email already exists');

  // خلي الـ role الافتراضي client لو مش متبعتش
  const role = dto.role || UserRole.CLIENT;

  // هنا هنسميها createUser بدل createClient
  const user = await this.usersService.createUser({ ...dto, role });

  // لو role = client → اعمل record في جدول clients
  if (role === UserRole.CLIENT) {
    await this.usersService.createClientRecord(user);
  }

  const payload = { sub: user.id, email: user.email, role: user.role };
  return { access_token: this.jwtService.sign(payload) };
}


  async login(dto: LoginDto) {
    const user = await this.usersService.validatePassword(dto.email, dto.password);
    if (!user) throw new UnauthorizedException('Invalid credentials');
    const payload = { sub: user.id, email: user.email, role: user.role };
    return { access_token: this.jwtService.sign(payload) };
  }
}
