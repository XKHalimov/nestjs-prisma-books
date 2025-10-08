import {
  ConflictException,
  Injectable,
  UnauthorizedException,
  HttpStatus,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from 'src/prisma/prisma.service';
import { SigninDto, SignupDto } from './dto/auth.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
  ) {}

  async signup(dto: SignupDto) {
    const hashed = await bcrypt.hash(dto.password, 10);

    try {
      const user = await this.prisma.user.create({
        data: {
          email: dto.email,
          password: hashed,
          name: dto.name,
        },
      });

      const token = this.jwt.sign({
        sub: user.id,
        email: user.email,
      });

      return {
        statusCode: HttpStatus.CREATED,
        success: true,
        message: 'User registered successfully',
        data: {
          access_token: token,
          user: {
            id: user.id,
            email: user.email,
            name: user.name,
          },
        },
      };
    } catch (error) {
      if (error.code === 'P2002') {
        throw new ConflictException({
          statusCode: HttpStatus.CONFLICT,
          success: false,
          message: 'Email already exists',
        });
      }
      throw error;
    }
  }

  async signin(dto: SigninDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (!user) {
      throw new UnauthorizedException({
        statusCode: HttpStatus.UNAUTHORIZED,
        success: false,
        message: 'Invalid credentials (email not found)',
      });
    }

    const passwordMatches = await bcrypt.compare(dto.password, user.password);
    if (!passwordMatches) {
      throw new UnauthorizedException({
        statusCode: HttpStatus.UNAUTHORIZED,
        success: false,
        message: 'Invalid credentials (wrong password)',
      });
    }

    const token = this.jwt.sign({ sub: user.id, email: user.email });

    return {
      statusCode: HttpStatus.OK,
      success: true,
      message: 'Login successful',
      data: {
        access_token: token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
        },
      },
    };
  }
}
