import { Injectable, ConflictException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UserRole } from '@prisma/client';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService
  ) {}

  async register(email: string, name: string, phone: string, passwordHash: string, role?: UserRole) {
    const existing = await this.prisma.user.findUnique({ where: { email } });
    if (existing) {
      throw new ConflictException('Email already registered');
    }
    const hashed = await bcrypt.hash(passwordHash, 10);
    const user = await this.prisma.user.create({
      data: {
        email,
        name,
        phone,
        passwordHash: hashed,
        role: role || UserRole.CUSTOMER,
      },
    });

    // Automatically create Profiles for specific roles
    if (user.role === UserRole.AFFILIATE) {
      await this.prisma.affiliateProfile.create({
        data: {
          userId: user.id,
          referralCode: `REF-${user.name.split(' ')[0].toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
        },
      });
    } else if (user.role === UserRole.VENDOR) {
      await this.prisma.vendorProfile.create({
        data: {
          userId: user.id,
          companyName: `${user.name}'s Agency`,
          businessType: 'HOTEL',
          address: 'Default address',
        },
      });
    }

    return this.generateToken(user);
  }

  async login(email: string, passwordHash: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user || !user.passwordHash) {
      throw new UnauthorizedException('Invalid email or password');
    }
    const isMatch = await bcrypt.compare(passwordHash, user.passwordHash);
    if (!isMatch) {
      throw new UnauthorizedException('Invalid email or password');
    }
    return this.generateToken(user);
  }

  async googleLogin(googleId: string, email: string, name: string) {
    let user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) {
      user = await this.prisma.user.create({
        data: {
          email,
          name,
          googleId,
          isVerified: true,
          role: UserRole.CUSTOMER,
        },
      });
    } else if (!user.googleId) {
      user = await this.prisma.user.update({
        where: { email },
        data: { googleId, isVerified: true },
      });
    }
    return this.generateToken(user);
  }

  private generateToken(user: any) {
    const payload = { email: user.email, sub: user.id, role: user.role };
    return {
      accessToken: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        phone: user.phone,
      },
    };
  }
}
