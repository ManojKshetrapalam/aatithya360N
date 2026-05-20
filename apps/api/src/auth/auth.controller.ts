import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UserRole } from '@prisma/client';

class RegisterDto {
  email: string;
  name: string;
  phone: string;
  passwordHash: string;
  role?: UserRole;
}

class LoginDto {
  email: string;
  passwordHash: string;
}

class GoogleLoginDto {
  googleId: string;
  email: string;
  name: string;
}

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  async register(@Body() dto: RegisterDto) {
    return this.authService.register(dto.email, dto.name, dto.phone, dto.passwordHash, dto.role);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body() dto: LoginDto) {
    return this.authService.login(dto.email, dto.passwordHash);
  }

  @Post('google')
  @HttpCode(HttpStatus.OK)
  async googleLogin(@Body() dto: GoogleLoginDto) {
    return this.authService.googleLogin(dto.googleId, dto.email, dto.name);
  }
}
